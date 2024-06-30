export type TAssesmenListResponse = TMetaResponseSingle<TAssesmenListItem>;


export interface TAssesmenListData {
    assessments: TAssesmenListItem[]
}

export interface TAssesmenListItem {
    id: string
    topic: string
    description: string
    thumbnail: string
    start_at: string
    end_at: string
    major_id: string
    major_name: string
    subject_id: string
    subject_name: string
    creator_id: string
    creator_full_name: string
    creator_avatar: any
    created_at: string
    updated_at: string
}

export interface TAssesmenTakeWithIdPayload {
    id: string
    payload: TAssesmenTakePayload
}

export interface TAssesmenTakePayload {
    type: string
}

export type TAssesmenTakeResponse = TMetaResponseSingle<TAssesmenTakeData>;

export interface TAssesmenTakeData {
    session: TAssesmenTakeSession
}

export interface TAssesmenTakeSession {
    id: string
    type: string
    day: string
    time: string
    status: string
    assessment_id: number
    booked_by: string
    booked_at: string
}