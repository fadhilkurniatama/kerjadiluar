export const VideoPlayerPanduan = ({ isActive }: { isActive: string }) => {
  return (
    <div className="h-max mx-auto md:w-max w-full">
      {isActive === 'panduan' ? (
        <video
          key="panduan"
          controls
          className="rounded-xl w-full md:w-[768px] h-auto"
        >
          <source src="/video/panduan-kampus-gratis.mp4" type="video/mp4" />
          <source src="/video/panduan-kampus-gratis.ogv" type="video/ogg" />
          Your browser does not support the video tag.
        </video>
      ) : (
        <video
          key="faq"
          controls
          className="rounded-xl w-full md:w-[768px] h-auto"
        >
          <source src="/video/faq-kampus-gratis.mp4" type="video/mp4" />
          <source src="/video/faq-kampus-gratis.ogv" type="video/ogg" />
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
};
