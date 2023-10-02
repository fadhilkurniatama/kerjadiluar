import { PopupModal } from '@kampus-gratis/components/molecules';
import { FC } from 'react';

type Props = {
  onClose: () => void;
  onSubmit: () => void;
  popUpSubmit: boolean;
};

const PopUpModalSubmit: FC<Props> = (props) => {
  return (
    <PopupModal
      onClose={props.onClose}
      icon={'/icons/rencana-studi/warning.svg'}
      popupTitle="Kirim"
      lookup={props.popUpSubmit}
    />
  );
};
