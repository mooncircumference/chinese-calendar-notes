export type NoteType = 'birthday' | 'memo' | 'anniversary' | 'other'

export interface Note {
  id: string
  dateKey: string
  type: NoteType
  title: string
  content: string
  repeatYearly: boolean
  createdAt: string
}

export type NoteDraft = Pick<
  Note,
  'type' | 'title' | 'content' | 'repeatYearly'
>
