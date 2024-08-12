'use client';

import {
  BreadCrumb,
  Button,
  LoadingSpinner,
} from '@kampus-gratis/components/atoms';
import { useQueryClient } from '@tanstack/react-query';
import EmptyState from 'apps/kg/components/empty-state';
import { StudiKuBreadCumbs } from 'apps/kg/utils/constantStudiKu';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Fragment, ReactElement, useEffect, useMemo, useState } from 'react';
import { BsFillPlayCircleFill } from 'react-icons/bs';
import { FaCheckCircle } from 'react-icons/fa';
import { IoDocumentText } from 'react-icons/io5';
import YouTube, { YouTubePlayer, YouTubeProps } from 'react-youtube';
import {
  useGetModuleContentById,
  usePopupConfirmModul,
  useWatchedVideoSubmitById,
} from '../../../../hooks/mystudy/module/hook';
import {
  TModuleContentItem,
  TModuleVideo,
} from '../../../../types/module-content';
import { ModuleButton } from '../components/button';
import { ModulePopup } from './pop-up';

export const ModuleContentModule = (): ReactElement => {
  const { subjectId, sessionId, moduleId } = useParams();
  const { data, isLoading } = useGetModuleContentById(
    subjectId as string,
    sessionId as string,
    moduleId as string
  );
  const { setPopupStatus } = usePopupConfirmModul();
  const { mutate } = useWatchedVideoSubmitById();
  const dataModuleContents: TModuleContentItem = useMemo(
    () => data?.data.module as TModuleContentItem,
    [data]
  );
  const queryClient = useQueryClient();
  const router = useRouter();

  const idVideoGroup = useMemo(() => {
    return dataModuleContents?.videos.map((video, i) => {
      return {
        id: video?.id,
        title: video?.title,
        description: video?.description,
        duration_in_seconds: video?.duration_in_seconds,
        is_video_seen: video?.is_video_seen,
        module_id: video?.module_id,
        url: video?.url.match(
          /(?<=v=|v\/|vi\/|vi=|youtu\.be\/|\/v\/|\/embed\/|\/shorts\/|\/youtu.be\/|\/v=|\/e\/|\/u\/\w\/|\/embed\/|\/v\/|\/watch\?v=|youtube.com\/watch\?v=|youtu.be\/)([^#&?\n]*)/
        )?.[0] as string,
      };
    });
  }, [dataModuleContents]);

  const [isExecuted, setIsExecuted] = useState(false);
  const [videoItem, setVideoItem] = useState<TModuleVideo>({
    id: '',
    title: '',
    description: '',
    duration_in_seconds: 0,
    is_video_seen: false,
    module_id: '',
    url: '',
  });

  useEffect(() => {
    if (!isExecuted && idVideoGroup && idVideoGroup.length > 0) {
      setVideoItem(idVideoGroup[0]);
      setIsExecuted(true);
    }
  }, [idVideoGroup, isExecuted]);

  function handleSidebarVideosClicked(val: TModuleVideo) {
    setVideoItem(val);
  }

  const onPlayerReady: YouTubeProps['onReady'] = (event: any) => {
    event.target.pauseVideo();
  };
  const onPlayerStateChange = (event: {
    target: YouTubePlayer;
    data: number;
  }): void => {
    if (event.data === YouTube.PlayerState.ENDED) {
      mutate(videoItem.id, {
        onSuccess: () => {
          queryClient.invalidateQueries(['module-content-get']);
        },
      });

      const index = idVideoGroup?.findIndex(
        (video) => video.id === videoItem.id
      );
      if (index !== -1) {
        if (index + 1 < idVideoGroup?.length) {
          setVideoItem({
            id: idVideoGroup[index + 1].id,
            title: idVideoGroup[index + 1].title,
            description: idVideoGroup[index + 1].description,
            duration_in_seconds: idVideoGroup[index + 1].duration_in_seconds,
            is_video_seen: idVideoGroup[index + 1].is_video_seen,
            module_id: idVideoGroup[index + 1].module_id,
            url: idVideoGroup[index + 1].url,
          });
        }
      }
    }
  };

  const opts: YouTubeProps['opts'] = {
    height: '300',
    width: '800',
    playerVars: {
      autoplay: 1,
    },
  };

  const moduleContentBreadcrumb = [
    ...StudiKuBreadCumbs,
    {
      name: data?.data.detail.subject_name,
      link: `/studi-ku/${subjectId}`,
    },
    {
      name: dataModuleContents?.title,
      link: `/studi-ku/${subjectId}/session/${sessionId}/${moduleId}`,
    },
  ];

  const dataSubjectDetails = data?.data.detail;

  useEffect(() => {
    if (dataSubjectDetails?.subject_name != undefined)
      document.title = `Modul ${dataModuleContents.title} - Pertemuan ${dataSubjectDetails.session_no} - ${dataSubjectDetails?.subject_name} | Kampus Gratis`;

    if (
      typeof window !== 'undefined' &&
      dataSubjectDetails?.subject_name != undefined
    ) {
      window.gtag('config', 'G-YWYY60L1FX', {
        page_title: `Modul ${dataModuleContents.title} - Pertemuan ${dataSubjectDetails.session_no} - ${dataSubjectDetails?.subject_name} | Kampus Gratis`,
        page_location: window.location.href,
        page_path: window.location.pathname,
      });
    }
  }, [dataSubjectDetails, dataModuleContents]);

  if (isLoading) return <LoadingSpinner />;

  if (!data?.data)
    return <EmptyState text="Oops! Konten modul ini belum tersedia." />;

  const hasModules =
    dataModuleContents?.videos ||
    (dataModuleContents?.videos.length > 0 && dataModuleContents?.articles) ||
    (dataModuleContents?.articles.length > 0 &&
      dataModuleContents?.documents) ||
    (dataModuleContents?.documents.length > 0 &&
      dataModuleContents?.journals) ||
    dataModuleContents?.journals.length > 0;

  return (
    <Fragment>
      <BreadCrumb
        className="px-5"
        items={moduleContentBreadcrumb}
        bgColor="bg-white"
      />
      <ModulePopup moduleId={dataModuleContents?.id as string} />
      {dataModuleContents && (
        <div className="flex flex-col h-full w-full items-center px-4 lg:px-8 mb-10 max-w-[1440px] mx-auto">
          <h1 className="mx-auto lg:text-3xl text-lg font-bold my-10">
            {dataModuleContents?.title}
          </h1>
          <div className="flex xl:flex-row flex-col w-full h-full gap-8 xl:gap-16">
            <section className="flex w-full">
              <div className="flex flex-col w-full h-auto gap-4 justify-center items-center">
                {dataModuleContents?.videos &&
                dataModuleContents?.videos.length > 0 &&
                videoItem ? (
                  <YouTube
                    videoId={videoItem?.url}
                    opts={opts}
                    onReady={onPlayerReady}
                    onStateChange={onPlayerStateChange}
                    iframeClassName="xl:w-[728px] md:w-[728px] xl:h-[398px] lg:h-[508px] w-[350px] h-[240px]"
                  />
                ) : (
                  <>
                    <div className="md:hidden flex items-center justify-center w-full h-[240px] bg-gray-100 rounded-lg">
                      <p className="text-gray-500">Tidak ada video</p>
                    </div>
                    <div className="hidden md:block">
                      <EmptyState text="Tidak ada video" />
                    </div>
                  </>
                )}
                <div className="shadow-lg rounded-lg p-5 lg:p-10 w-full h-full mt-3 md:mt-6 lg:mt-0 flex flex-col justify-between">
                  <div className="">
                    <h1 className="font-bold text-xl">{videoItem?.title}</h1>
                    <div className="w-full border-t rounded-lg border-gray-300 my-4"></div>
                    <p className="text-gray-500">
                      {!videoItem?.description || videoItem?.description === '-'
                        ? 'Tidak ada deskripsi'
                        : videoItem?.description}
                    </p>
                  </div>
                  {/* <div className="w-full flex justify-between mt-6">
                    <Link
                      href={`/studi-ku/${subjectId}/session/${sessionId}`}
                      className="text-blue-500 hover:text-blue-500/80 cursor-pointer flex items-center gap-x-2 underline"
                    >
                      <FaArrowLeft />
                      Kembali
                    </Link>
                    <button
                      className={`text-white px-4 py-2 rounded-md shadow-sm text-sm ${
                        hasModules ? 'bg-blue-base' : 'bg-gray-300'
                      }`}
                      onClick={() => {
                        dataModuleContents?.status === 'FINISHED'
                          ? router.push(`/studi-ku/${subjectId}`)
                          : toast.error('Selesaikan modul terlebih dahulu');
                      }}
                      disabled={!hasModules}
                    >
                      Lanjutkan Ke Kuis
                    </button>
                  </div> */}
                </div>
              </div>
            </section>
            <section className="flex flex-col w-full shadow-lg rounded-lg p-6 justify-between">
              <div className="flex flex-col w-full">
                <section className="flex flex-col">
                  <h1 className="font-bold text-xl">Video</h1>
                  <div className="overflow-auto max-h-[300px]">
                    <div className="flex flex-col gap-y-2 pt-6">
                      {Array.isArray(idVideoGroup) &&
                      idVideoGroup.length > 0 ? (
                        idVideoGroup.map((video, index) => (
                          <button
                            key={index}
                            onClick={() =>
                              handleSidebarVideosClicked({
                                id: video.id,
                                title: video.title,
                                description: video.description,
                                duration_in_seconds: video.duration_in_seconds,
                                is_video_seen: video.is_video_seen,
                                module_id: video.module_id,
                                url: video.url,
                              })
                            }
                            className={`w-full py-2 px-3 rounded-md shadow-sm text-start
                            ${
                              video.id === videoItem?.id
                                ? 'bg-blue-base text-white'
                                : video.is_video_seen
                                ? 'border border-green-300 bg-green-100 text-green-700'
                                : 'bg-white text-gray-400 hover:bg-gray-100 hover:text-gray-500 border border-gray-100'
                            }
                          `}
                          >
                            <div className="flex items-center gap-x-3">
                              <BsFillPlayCircleFill
                                size={36}
                                className="text-success-base py-1"
                              />
                              <p className="text-sm">
                                {video.title ||
                                  `${dataModuleContents?.title} ${index + 1}`}
                              </p>
                            </div>
                          </button>
                        ))
                      ) : (
                        <p className="text-gray-500">Tidak ada video</p>
                      )}
                    </div>
                  </div>
                </section>
                <div className="w-full border-t rounded-lg border-gray-300 mt-6 mb-4"></div>
                <section className="flex flex-col">
                  <h1 className="font-bold text-xl">Dokumen</h1>
                  <div className="flex flex-col pt-2">
                    {dataModuleContents?.documents &&
                    dataModuleContents?.documents.length > 0 ? (
                      <>
                        {dataModuleContents?.documents.map((doc, i) => (
                          <Link
                            href={doc?.document_file}
                            target="_blank"
                            key={i}
                          >
                            <Button
                              key={i}
                              type="button"
                              className="flex items-center text-gray-400 gap-x-2 w-full py-2 px-3 rounded-md shadow-sm border border-gray-100 hover:bg-gray-100 hover:text-gray-500 text-start"
                            >
                              <IoDocumentText
                                size={36}
                                className="text-red-base py-1"
                              />
                              <p className="text-sm">{doc?.title}</p>
                            </Button>
                          </Link>
                        ))}
                      </>
                    ) : (
                      <p className="text-gray-500">Tidak ada dokumen</p>
                    )}
                  </div>
                </section>
                <div className="w-full border-t rounded-lg border-gray-300 mt-6 mb-4"></div>
                <section className="flex flex-col">
                  <h1 className="font-bold text-xl">Jurnal</h1>
                  <div className="flex flex-col pt-2">
                    {dataModuleContents?.journals &&
                    dataModuleContents?.journals.length > 0 ? (
                      <>
                        {dataModuleContents?.journals.map((journal, i) => (
                          <Link
                            href={journal?.journal_file}
                            target="_blank"
                            key={i}
                          >
                            <Button
                              key={i}
                              type="button"
                              className="flex items-center text-gray-400 gap-x-2 w-full py-2 px-3 rounded-md shadow-sm border border-gray-100 hover:bg-gray-100 hover:text-gray-500 text-start"
                            >
                              <IoDocumentText
                                size={36}
                                className="text-red-base py-1"
                              />
                              <p className="text-sm">{journal?.title}</p>
                            </Button>
                          </Link>
                        ))}
                      </>
                    ) : (
                      <p className="text-gray-500">Tidak ada jurnal</p>
                    )}
                  </div>
                </section>
                <div className="w-full border-t rounded-lg border-gray-300 mt-6 mb-4"></div>
                <section className="flex flex-col">
                  <h1 className="font-bold text-xl">Artikel</h1>
                  <div className="flex flex-col pt-2">
                    {dataModuleContents?.articles &&
                    dataModuleContents?.articles.length > 0 ? (
                      <>
                        {dataModuleContents?.articles.map((article, i) => (
                          <Link
                            href={article?.article_file}
                            target="_blank"
                            key={i}
                          >
                            <Button
                              key={i}
                              type="button"
                              className="flex items-center text-gray-400 gap-x-2 w-full py-2 px-3 rounded-md shadow-sm border border-gray-100 hover:bg-gray-100 hover:text-gray-500 text-start"
                            >
                              <IoDocumentText
                                size={36}
                                className="text-red-base py-1"
                              />
                              <p className="text-sm">{article?.title}</p>
                            </Button>
                          </Link>
                        ))}
                      </>
                    ) : (
                      <p className="text-gray-500">Tidak ada artikel</p>
                    )}
                  </div>
                </section>
              </div>
              <div className="w-fit lg:mt-16 md:mt-10 mt-7 mb-5 mx-auto">
                {hasModules ? (
                  dataModuleContents?.status === 'FINISHED' ? (
                    <ModuleButton
                      className="px-3 cursor-default"
                      color={'green'}
                      text="Modul Selesai"
                      size="regular"
                      icon={<FaCheckCircle size={18} className="text-white" />}
                    />
                  ) : (
                    <ModuleButton
                      className="px-3"
                      color={'blue'}
                      text="Selesaikan Modul"
                      size="regular"
                      onClick={() => setPopupStatus(true)}
                      icon={
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 18 18"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M16.0889 10.915L11.0011 16.0049L8.49951 16.5052L8.99982 14.0036L14.0903 8.91377C14.3548 8.64886 14.7137 8.5 15.088 8.5C15.4622 8.5 15.8212 8.64886 16.0856 8.91377L16.0916 8.91911C16.6419 9.47105 16.6407 10.3645 16.0889 10.915Z"
                            stroke="white"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M6.4958 14.5042H2.4933C1.94067 14.5042 1.49268 14.0562 1.49268 13.5036V2.49672C1.49268 1.94409 1.94067 1.49609 2.4933 1.49609H12.4996C13.0522 1.49609 13.5002 1.94409 13.5002 2.49672V6.99953"
                            stroke="white"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M6.49561 4.49609H10.4981"
                            stroke="white"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M4.49463 7.5H10.4984"
                            stroke="white"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M4.49463 10.5H9.49775"
                            stroke="white"
                            strokeWidth="1.5"
                          />
                        </svg>
                      }
                    />
                  )
                ) : (
                  <ModuleButton
                    className="px-3 cursor-default"
                    color={'gray'}
                    text="Modul Belum Tersedia"
                    size="regular"
                  />
                )}
              </div>
            </section>
          </div>
        </div>
      )}
    </Fragment>
  );
};
