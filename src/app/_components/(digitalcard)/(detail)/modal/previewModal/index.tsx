"use client";

import { useState } from "react";
import S from "../styles.module.scss";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { copyToClipboard, fileDownload } from "@/utils/handler";
import useShareSelectStore from "@/store/useShareSelectStore";
import { LoadingSpinner } from "@icons/index";
import Image from "next/image";
import ModalWrap from "..";

(pdfjs.GlobalWorkerOptions as any).workerPort = null;
pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

const PreviewModal = () => {
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);

  const { isPreview, resetChecked, handlePreview } = useShareSelectStore();

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  if (!isPreview) return null;

  const isPdf = isPreview.type === "STATEMENT";
  const isLabel = isPreview.type === "CARD";

  return (
    <ModalWrap>
      <div
        className={`${S["content"]} ${
          isPdf ? S["content-pdf"] : S["content-img"]
        }`}
      >
        {isPdf ? (
          <>
            <div className={S["pdf-page"]}>
              <button
                onClick={() => setPageNumber((prev) => prev + -1)}
                disabled={pageNumber <= 1}
              >
                &lt; 이전페이지
              </button>
              <p>
                {pageNumber} / {numPages}
              </p>
              <button
                onClick={() => setPageNumber((prev) => prev + +1)}
                disabled={pageNumber >= numPages}
              >
                다음페이지 &gt;
              </button>
            </div>
            <div className={S["pdf"]}>
              <Document
                file={isPreview.previewUrl}
                onLoadSuccess={onDocumentLoadSuccess}
                loading={<LoadingSpinner />}
              >
                <Page width={358} pageNumber={pageNumber} />
              </Document>
            </div>
            <div className={S["share"]}>
              <input
                className={S["share-url"]}
                defaultValue={isPreview.sharedUrl}
                readOnly
              />
              <button
                className={S["share-btn"]}
                onClick={() => {
                  copyToClipboard(isPreview.sharedUrl!);
                }}
              >
                COPY
              </button>
            </div>
          </>
        ) : (
          <div className={S["labelImg"]}>
            <Image
              src={isPreview.previewUrl}
              alt={`${isPreview.title} label image`}
              fill
              priority
              unoptimized
            />
          </div>
        )}
      </div>
      <div className={S["handler"]}>
        <button
          className={S["close"]}
          onClick={() => {
            handlePreview();
            resetChecked();
          }}
        >
          닫기
        </button>
        <button
          className={S["download"]}
          onClick={() => {
            fileDownload(isPreview.previewUrl, {
              name: `${isPdf ? "작품소개서" : isLabel ? "라벨" : "스티커"}_${
                isPreview.title
              }`,
              type: isPdf ? "pdf" : "png",
            });
          }}
        >
          다운로드
        </button>
      </div>
    </ModalWrap>
  );
};

export default PreviewModal;
