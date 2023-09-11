import { ChangeEvent } from 'react';

type Props = {
  onNewSelectedFile: (imageResult: string) => void;
  setEditPhoto: (value: boolean) => void;
  setFileAvatar: (value: any) => void;
};
function AvatarUploadTrigger({
  onNewSelectedFile,
  setEditPhoto,
  setFileAvatar,
}: Props) {
  const onSelectFile = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileAvatar(e.target.files[0]);
      const reader = new FileReader();
      // on load the reader.result is always an image
      reader.addEventListener('load', () => {
        onNewSelectedFile(reader.result as string);
      });
      reader.readAsDataURL(e.target.files[0]);
    }
  };
  return (
    <label
      htmlFor="avatar"
      className="px-4 py-2 cursor-pointer text-neutral-700 bg-neutral-50 hover:bg-neutral-100"
      onClick={() => {
        setEditPhoto(false);
      }}
    >
      Unggah Foto
      <input
        type="file"
        accept="image/*"
        onChange={onSelectFile}
        id="avatar"
        className="hidden"
      />
    </label>
  );
}
export default AvatarUploadTrigger;
