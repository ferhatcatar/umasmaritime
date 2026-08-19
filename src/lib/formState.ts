/** 'use server' dosyalari yalnizca async fonksiyon export edebildigi icin ayri modul. */
export type FormState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Record<string, string>
}

export const initialFormState: FormState = { status: 'idle' }
