export interface LoginDataType {
  email: string;
  password: string;
}

export interface UserChartDataType {
  month: string;
  Outbound: string;
}

export interface CampaignCustomersNumberType {
  from: string;
  unread_count: number;
}

export interface UserDashboardDataType {
  TotalSMSCampaign: number;
  TotalOutgoingSMS: number;
  CurrentMonthOutgoingSMS: number;
  TotalChatWithCustomer: number;
  userOutgoingChartData: UserChartDataType[];
  CampaignCustomersNumber: CampaignCustomersNumberType[];
}

export interface CampaignsDataType {
  name: string;
  id: number;
}

export interface useCampaignType {
  campaign: CampaignsDataType[];
  setCampaign: (campaign: CampaignsDataType[]) => void;
}

export interface NumbersType {
  number: string;
  unread_count: number;
  isPin: number;
  created_at: string;
}

export interface ChatsType {
  id: number;
  created_at: string;
  direction: string;
  media_url: string;
  message: string;
  sender_id: number | null;
  status: number;
  user?: {
    name: string;
  };
  from: string;
  to: string;
  appendID?: number;
}

export interface ViewersType {
  email: string;
  name: string;
  role: string;
}

export interface TypingUsersType {
  name: string;
}

export interface MessageType {
  campaignId: number;
  number: string;
  type: 1 | 2;
  message: string;
  appendID: number;
  media?: File[];
}

export interface OneToOneMessageType {
  campaignId: number;
  number: string;
  type: 1 | 2;
  message: string;
  appendID: number;
  media?: File[];
  from_number: number;
}

export interface ShortcutMessageType {
  code: string;
  message: string;
}

type ViewType = {
  name: string;
  email: string;
  viewAt: string;
};

export interface MessageDetailsType {
  createdBy: string;
  createdAt: string;
  Views: ViewType[];
}

export interface NotificationType {
  title: string;
  body: string;
  campaignId: number;
}

export interface useRoleType {
  isFetching: boolean;
  isMonitor: boolean;
  checkIsMonitor: () => void;
  setIsMonitor: (isMonitor: boolean) => void;
}

export interface MonitorDashboardDataType {
  TotalAgents: number;
  TotalCampaign: number;
  TotalIncomingSMS: number;
  TotalOutgoingSMS: number;
  CampaignChartData: {
    month: string;
    Outbound: string;
    Inbound: string;
  }[];
  AgentChartData: {
    month: string;
    Outbound: string;
  }[];
  AgentCompareChart: {
    Outbound: string;
    user?: {
      name: string;
    } | null;
  }[];
}

export interface MonitorCampaignChartDataType {
  month: string;
  Outbound: string;
  Inbound: string;
}

export interface MonitorAgentChartDataType {
  month: string;
  Outbound: string;
}

export interface MonitorAgentCompareChartType {
  Outbound: string;
  user: {
    name: string;
  };
}

export interface OnlineUserType {
  campaign_id: string;
  campaign_name: string;
}

export interface CampaignType {
  campaign_id: string;
  campaign_name: string;
  number: string;
}

export interface TotalOnlineUsersType {
  user_id: string;
  user_name: string;
  createdAt: string;
  campaign: CampaignType[];
}

export interface LastViewType {
  _id: string; // Unique identifier
  UserEmail: string; // Email of the user
  UserName: string; // Name of the user
  Records: {
    Number: string; // Phone number
    SMS_Campaign_ID: number; // Campaign ID
  };
  createdAt: string; // Timestamp of when the record was created
}

export interface AgentWiseReportType {
  to: string;
  total_sms: string;
  user?: {
    name: string;
    email: string;
  } | null;
  sms_campaign?: {
    name: string;
  } | null;
}

export interface HistroyReportType {
  message_type: string;
  to: string;
  direction: string;
  media_url: string;
  message: string;
  status: number;
  createdAt: string;
}

export interface SearchResponse {
  numbers: {
    number: string;
    unread_count: number;
    created_at: string; // ISO date string
  }[];
  messages: MessagesData;
}

export interface NumberDetails {
  numbers: string;
  unread_count: number;
  created_at: string; // ISO date string
}

export interface MessagesData {
  count: number;
  total_page: number;
  current_page: number;
  limit: number;
  data: MessageDetails[];
}

export interface MessageDetails {
  number: string;
  message: string;
  createdAt: string; // ISO date string
}

export interface SmsGatewayNumber {
  gateway_number: string;
}

export interface CampaignNumbers {
  name: string;
  sms_gateways_numbers: SmsGatewayNumber[];
}

export interface GrammerErrorType {
  offset: number,
  length: number,
  replacements: { value: string }[],
  shortMessage: string
}

export interface UserNumberPinType {
  campaign_id: number,
  number: string
}

export interface Disposition_Status_Type {
  campaign_id: number,
  status: string,
  number: string,
}
