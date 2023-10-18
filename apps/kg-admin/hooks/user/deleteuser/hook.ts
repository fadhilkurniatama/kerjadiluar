import { useRecoilState } from 'recoil';
import { PopupDeleteOpen } from './atom';

type TReturnTypes = {
  setDeleteStatus: (val: boolean) => void;
  getDeleteStatus: boolean;
};
export const usePopupDelete = (): TReturnTypes => {
  const [get, set] = useRecoilState(PopupDeleteOpen);
  return {
    setDeleteStatus: (val) => set(val),
    getDeleteStatus: get,
  };
};
