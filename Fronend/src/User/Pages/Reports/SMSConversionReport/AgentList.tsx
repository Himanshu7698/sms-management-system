import React, { useEffect, useState } from "react";
import { RenderPaginationButtons } from "../../../../Components/Paginations";
import { useLocation, useNavigate } from "react-router-dom";
import { UserListApi } from "../../../Api";
import { AxiosResponse } from "axios";
import { useQuery } from "react-query";

interface UserTypes {
  name: string;
  email: string;
  id: number;
}
interface PropsType {
  selectedAgent: number | null;
  setSelectedAgent: (v: number | null) => void;
}

export default function AgentList({selectedAgent, setSelectedAgent}:PropsType) {
  const [users, setUsers] = useState<UserTypes[]>([]);
  const [search, setSearch] = useState("");
  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [info, setInfo] = useState<{
    count: number;
    current_page: number;
    limit: number;
    total_page: number;
  }>();
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const { state } = useLocation();

  const { refetch } = useQuery({
    queryKey: [
      "User_List",
      { search, is_pagination: true, page, campaign_id: state?.id },
    ],
    queryFn: UserListApi,
    onSuccess: (resp: AxiosResponse) => {
      setIsLoading(false);
      setUsers(resp.data?.users || []);
      setPage(resp.data?.info?.current_page || 1);
      setInfo(resp?.data?.info);
      setIsFirstLoad(false);
    },
    enabled: false,
  });

  useEffect(() => {
    if (!state?.id) navigate("/report/sms-conversion-report/campaign-list");
    refetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= (info?.total_page || 1)) {
      setPage(page);
    }
  };

  useEffect(() => {
    if (isFirstLoad) return;
    setIsLoading(true);
    let debounce = setTimeout(() => {
      refetch();
    }, 300);

    return () => {
      clearTimeout(debounce);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);
  return (
    <React.Fragment>
      <div className="w-100 mb-2">
        <div className="input-group">
          <input
            type="search"
            className="form-control"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="input-group-append">
            <button type="submit" className="btn border cursor-pointer-none">
              <i className="fas fa-search"></i>
            </button>
          </div>
        </div>
      </div>
      <div className="d-flex w-100 flex-column gap-2 flex-grow-1">
        {isLoading ? (
          <div className="text-center">
            <div className="loader" style={{height:50, width:50}}></div>
          </div>
        ) : users.length !== 0 ? (
          users.map((item, i) => (
            <React.Fragment key={i}>
              <div
                className={`cursor-pointer p-2 rounded-3 ${selectedAgent === item?.id ? "bg-olive" : "hover-gray"}`}
                style={{ boxShadow: "rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px" }}
                onClick={()=>setSelectedAgent(item?.id)}
              >
                <p className="fw-semibold fs-14 mb-0">{item?.name}</p>
                <p className="mb-0 fs-12">
                  <small>{item?.email}</small>
                </p>
              </div>
            </React.Fragment>
          ))
        ) : (
          <div className="text-center">
            <p className="text-center">No Data Found</p>
          </div>
        )}
      </div>
      {info && info.total_page ? (
        <div className="pagination d-flex flex-wrap justify-content-center align-items-center my-2 w-100">
          <RenderPaginationButtons
            info={info}
            currentPage={page}
            handlePageChange={handlePageChange}
          />
        </div>
      ) : null}
    </React.Fragment>
  );
}
