import {
  resetInitialReducer,
  resetStateWillUnmount,
  useResetStateWillUnmount,
  useResetState,
  reset,
  setGlobalDispatch
} from './resetState'

const createResetState = (shouldReturnNewObj: boolean = false) => {
  return {
    onReducer: resetInitialReducer(shouldReturnNewObj),
    onAction: ({ dispatch }: any) => {
      if (dispatch) {
        setGlobalDispatch(dispatch)
      }
    }
  }
}

export {
  createResetState,
  resetStateWillUnmount,
  useResetStateWillUnmount,
  useResetState,
  reset
}

export default createResetState
