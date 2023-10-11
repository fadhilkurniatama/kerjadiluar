// Faculty

import { TMetaResponse, TMetaResponseSingle } from "./Meta"

export type TFaculty = {
  id: string
  name: string
  thumbnail: File
  slug: string
  updated_at: string
  created_at: string
  deleted_at: any
}

export type TAddFacultyPayload = {
  name: string
  thumbnail: File
}

export type TUpdateFacultyPayload = {
  name?: string
  thumbnail?: File
}

export type TDeleteFacultyPayload = {
  faculty_id: string
}
  
  export type TFacultyItem = {
    id: string
    name: string
    thumbnail: File | null
    slug: string
    major_count: string
  }

  export type TuseFacultyData = {
    getFacultyData: TFacultyResponse;
    setFacultyData: (val: TFacultyResponse) => void;
  }

  export type TFacultyResponse = TMetaResponse<TFacultyItem>
  export type TFacultyDetailResponse = TMetaResponseSingle<TFaculty>;
  export type TFacultyDetailResponse1 = TMetaResponseSingle<TFacultyItem>;


  // export type TPayloadItem = {
  //   id: string
  //   name: string
  //   thumbnail: File[],
  //   slug: string
  // }

  // export type TAddFacultyPayloadResponse = TMetaResponse<TAddFacultyPayload>

//   End Faculty

// Major
export type TMajorResponse =  {
    code: number
    status: string
    message: string
    data: TMajorItem[]
  }
  
  export type TMajorItem = {
    id: string
    faculty_id: string
    name: string
    degree: string
    major_head_id: string
    description: string
    thumbnail: string
    slug: string
    subject_count: number
    total_credit: number
  }

  export type TuseMajorData = {
    getMajorData: TMajorResponse;
    setMajorData: (val: TMajorResponse) => void;
  }


// End Major

// Subject
export type TSubjectItem = {
    id: string
    name: string
    subject_code: string
    duration_hours: number
    level: number
    teacher_id: string
    indicator: string
    study_experience: string
    teaching_materials: string
    basic_competencies: string
    tools_needed: string
    scoring: string
    description: string
    thumbnail: string
    credit: number
    slug: string
  }

  export type TSubjectResponse = TMetaResponse<TSubjectItem>

  export type TuseSubjectData = {
    getSubjectData: TSubjectResponse;
    setSubjectData: (val: TSubjectResponse) => void;
  }

//  End Major