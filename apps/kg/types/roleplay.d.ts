export type TRoleplayListResponse = TMetaResponseSingle<TRoleplayListItem>;


export interface TRoleplayListData {
    roleplays: TRoleplayListItem[]
}

export interface TRoleplayListItem {
    id: string
    topic: string
    description: string
    duration: number
    subject_id: string
    subject_name: string
    subject_type: string
    subject_thumbnail: string
    session_id: string
    session_title: string
    session_no: number
    status: string
    start_at: string
    end_at: string
}
