import React, { useEffect, useState, useRef } from 'react';
import { IoMdAdd } from "react-icons/io";
import { Modal } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { GetallSmsCampaign, DeleteSmsCampaign } from '../Features/smscampaign/Smscampaign';
import { RootState, AppDispatch } from '../Appstore/store';
import { Toast } from 'primereact/toast';
import { setIsLoading } from '../Features/loadingSlice';
import { formatDate } from '../helper';
import { GetallsmsGatewayNumber } from '../Features/smscampaign/smsgatewaynumbers';

function Sms_campaigns_list() {
    const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [search, setSearch] = useState<string>('');
    const [currentPage, setCurrentPage] = useState<number>(1);
    const limit = 10;
    const dispatch = useDispatch<AppDispatch>();
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path ? 'active' : '';
    const [debouncedSearch, setDebouncedSearch] = useState<string>(search);

    const { smscampaigndata, info, loading, error } = useSelector((state: RootState) => state.smscampaign);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(search.trim());
        }, 800);

        return () => {
            clearTimeout(handler);
        };
    }, [search]);

    useEffect(() => {
        dispatch(GetallSmsCampaign({ search: debouncedSearch, page: currentPage, limit }));
        dispatch(GetallsmsGatewayNumber({ search: debouncedSearch, page: currentPage, limit }));
    }, [dispatch, debouncedSearch, currentPage, limit]);


    const openDeleteModal = (id: number) => {
        setSelectedId(id);
        setShowDeleteModal(true);
    };

    const closeDeleteModal = () => {
        setShowDeleteModal(false);
        setSelectedId(null);
    };

    const confirmDelete = async () => {
        if (selectedId !== null) {
            const resultAction = await dispatch(DeleteSmsCampaign({ id: selectedId }));

            if (DeleteSmsCampaign.fulfilled.match(resultAction)) {
                dispatch(setIsLoading(true))
                dispatch(GetallSmsCampaign({ search: "", page: 1, limit: 10 }))
                const successMessage = 'SMS Campaign deleted successfully';

                toast.current?.show({
                    severity: 'success',
                    summary: 'Success',
                    detail: successMessage,
                    life: 3000,
                });

                setTimeout(() => {
                    dispatch(setIsLoading(false))
                }, 500);
            }
            else if (DeleteSmsCampaign.rejected.match(resultAction)) {
                const errorMessage = resultAction.error.message || 'Failed to delete SMS Gateway due to server error';

                toast.current?.show({
                    severity: 'error',
                    summary: 'Error',
                    detail: errorMessage,
                    life: 3000,
                });
            }
        }
        closeDeleteModal();
    };

    const handlePageChange = (page: number) => {
        if (page > 0 && page <= (info?.total_page || 1)) {
            setCurrentPage(page);
        }
    };

    const message = location.state?.message;
    const toast = React.useRef<Toast>(null);

    React.useEffect(() => {
        if (message) {
            toast.current?.show({
                severity: 'success',
                detail: message,
                life: 3000,
            });
        }
    }, [message]);

    return (
        <div className="wrapper">
            <Toast ref={toast} position="top-right" />
            <div className="content-wrapper">
                <section className="content">
                    <div className="container-fluid">
                        <div className="card mt-4">
                            <div className="card-header bg-white p-3 d-md-flex justify-content-md-between align-items-center">
                                <h2 className="w-100 text-md-start text-center mb-md-2 mb-3 fs-3">SMS Campaigns</h2>
                                <div className='d-sm-flex justify-content-between align-items-center mb-md-0 mb-3'>
                                    <div className="input-group input-group-sm pe-sm-3 mb-sm-0 mb-3 search-input">
                                        <input
                                            type="search"
                                            className="form-control float-right height-40px shadow-none"
                                            placeholder="Search"
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                        />
                                        <div className="input-group-append">
                                            <button type="submit" className="btn border cursor-pointer-none">
                                                <i className="fas fa-search" />
                                            </button>
                                        </div>
                                    </div>
                                    <Link to="/admin/sms-campaigns/add" className={`nav-link ${isActive('/admin/sms-campaigns')}`}>
                                        <button className='border-0 bg-button btn btn-primary text-white rounded-0 text-secondary w-100 px-2 py-2 fw-semibold d-flex justify-content-center align-items-center'>
                                            <IoMdAdd className="fs-4" />
                                        </button>
                                    </Link>
                                </div>
                            </div>
                            <div className="card-body p-0">
                                <>
                                    <div className='table-responsive'>
                                        <table className="table table-hover table-bordered text-nowrap">
                                            <thead>
                                                <tr>
                                                    <th className='ps-3 sr-no'>SR No</th>
                                                    <th>Name</th>
                                                    <th className='createdat'>Created At</th>
                                                    <th className='text-center action'>Actions</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {loading ? (
                                                    <tr>
                                                        <td colSpan={7} height={100}>
                                                            <div className="text-center" >
                                                                <div className="loader"></div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ) : smscampaigndata.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={7} height={100}>
                                                            <div className="text-center" >
                                                                <p className='mb-0 fs-4 fw-semibold'>No data found</p>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    smscampaigndata.map((item, index) => (
                                                        <tr key={item.id}>
                                                            <td className='ps-3'>{(currentPage - 1) * limit + index + 1}</td>
                                                            <td>{item.name}</td>
                                                            <td>{formatDate(item.createdAt)}</td>
                                                            <td className='text-center'>

                                                                <Link to={`/admin/sms-campaigns/view/${item.id}/details`}>
                                                                    <button className='ms-1 bg-transparent border-0 text-success fs-5'>
                                                                        <i className="fa-solid fa-hashtag"></i>
                                                                    </button>
                                                                </Link>
                                                                <Link to={`/admin/sms-campaigns/update/${item.id}`}>
                                                                    <button className="ms-1 bg-transparent border-0 text-primary fs-5">
                                                                        <i className="fa-solid fa-pen"></i>
                                                                    </button>
                                                                </Link>
                                                                <button onClick={() => openDeleteModal(item.id!)} className="ms-1 bg-transparent border-0 text-danger fs-5">
                                                                    <i className="fa-solid fa-trash"></i>
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>

                                    {smscampaigndata.length === 0 ? (<div></div>) : (
                                        <div className="pagination d-flex justify-content-center align-items-center my-4">
                                            <button
                                                onClick={() => handlePageChange(currentPage - 1)}
                                                disabled={currentPage === 1}
                                                className="btn border rounded-end-0 text-secondary me-1"
                                            >
                                                Previous
                                            </button>
                                            {info?.total_page && Array.from({ length: info.total_page }, (_, index) => (
                                                <button
                                                    key={index + 1}
                                                    onClick={() => handlePageChange(index + 1)}
                                                    className={`btn border rounded-0 me-1 ${currentPage === index + 1 ? 'btn-primary' : 'btn-outline-secondary'}`}
                                                >
                                                    {index + 1}
                                                </button>
                                            ))}
                                            <button
                                                onClick={() => handlePageChange(currentPage + 1)}
                                                disabled={currentPage === (info?.total_page || 1)}
                                                className="btn border rounded-start-0 text-secondary"
                                            >
                                                Next
                                            </button>
                                        </div>
                                    )}
                                </>
                            </div>
                        </div>
                    </div>
                </section >

                <Modal show={showDeleteModal} onHide={closeDeleteModal} centered>
                    <div className='p-3'>
                        <div className='text-center'>
                            <i style={{ fontSize: '50px' }} className="text-danger bi bi-info-circle"></i>
                        </div>
                        <Modal.Header className='d-block border-0 p-2 text-center'>
                            <Modal.Title>Confirm Delete</Modal.Title>
                        </Modal.Header>
                        <Modal.Body className='border-0 text-center p-2'>
                            Are you sure you want to delete this SMS Campaign
                        </Modal.Body>
                        <Modal.Footer className='border-0 justify-content-center'>
                            <button className="btn btn-danger" onClick={confirmDelete}>Delete</button>
                            <button className="btn btn-secondary" onClick={closeDeleteModal}>Cancel</button>
                        </Modal.Footer>
                    </div>
                </Modal>
            </div >
        </div >
    )
}

export default Sms_campaigns_list
