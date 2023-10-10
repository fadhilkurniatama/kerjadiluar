// Faculty

import { TMetaResponse } from "./Meta"


export type TFacultyResponse = {
    code: number
    status: string
    message: string
    data: TFacultyItem[]
  }
  
  export type TFacultyItem = {
    id: string
    name: string
    thumbnail: string
    slug: string
    major_count: string
  }

  export type TuseFacultyData = {
    getFacultyData: TFacultyResponse;
    setFacultyData: (val: TFacultyResponse) => void;
  }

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