export type ApiStateType<T> = {
  data: null | T
  loading: boolean
  error: null | string
}

export type BreedsAllType = Record<string, string[]>
