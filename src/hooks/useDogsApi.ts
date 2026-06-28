import { useRef, useCallback } from 'react'
import type { ApiStateType, BreedsAllType } from '../types/types'

export const useDogsApi = () => {
  const abortControllerRef = useRef<AbortController | null>(null)

  const fetchDogs = useCallback(
    (
      amount: number,
      setApiState: React.Dispatch<React.SetStateAction<ApiStateType<string[]>>>
    ) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
      const controller = new AbortController()
      abortControllerRef.current = controller

      setApiState((prev) => ({ ...prev, loading: true, error: null }))

      fetch(`https://dog.ceo/api/breeds/image/random/${amount}`, {
        signal: controller.signal,
      })
        .then((res) => res.json())
        .then((data) => {
          if (controller.signal.aborted) return
          setApiState((prev) => ({
            ...prev,
            data: data.message,
            loading: false,
            error: null,
          }))
        })
        .catch((error) => {
          if (error.name === 'AbortError') return
          setApiState((prev) => ({
            ...prev,
            data: null,
            loading: false,
            error: error.message,
          }))
        })
    },
    []
  )

  const fetchDogsByBreed = useCallback(
    (
      setApiState: React.Dispatch<React.SetStateAction<ApiStateType<string[]>>>,
      breed: string,
      count: number
    ) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
      const controller = new AbortController()
      abortControllerRef.current = controller

      setApiState((prev) => ({ ...prev, loading: true, error: null }))

      fetch(`https://dog.ceo/api/breed/${breed}/images/random/${count}`, {
        signal: controller.signal,
      })
        .then((res) => res.json())
        .then((data) => {
          if (controller.signal.aborted) return
          setApiState((prev) => ({
            ...prev,
            data: data.message,
            loading: false,
            error: null,
          }))
        })
        .catch((error) => {
          if (error.name === 'AbortError') return
          setApiState((prev) => ({
            ...prev,
            data: null,
            loading: false,
            error: error.message,
          }))
        })
    },
    []
  )

  const fetchBreedsList = useCallback(
    (
      setApiState: React.Dispatch<
        React.SetStateAction<ApiStateType<BreedsAllType>>
      >
    ) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
      const controller = new AbortController()
      abortControllerRef.current = controller

      setApiState((prev) => ({ ...prev, loading: true, error: null }))

      fetch('https://dog.ceo/api/breeds/list/all', {
        signal: controller.signal,
      })
        .then((res) => res.json())
        .then((data) => {
          if (controller.signal.aborted) return
          setApiState((prev) => ({
            ...prev,
            data: data.message,
            loading: false,
            error: null,
          }))
        })
        .catch((error) => {
          if (error.name === 'AbortError') return
          setApiState((prev) => ({
            ...prev,
            data: null,
            loading: false,
            error: error.message,
          }))
        })
    },
    []
  )

  return { fetchDogs, fetchDogsByBreed, fetchBreedsList }
}
