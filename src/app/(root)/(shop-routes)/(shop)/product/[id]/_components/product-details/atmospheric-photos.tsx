export type PhotoData = {
  alt: string;
  src: string;
};

export const AtmosphericPhotos = ({ photos }: { photos: PhotoData[] }) => {
  return (
    <div className="flex flex-col py-3 gap-7">
      <h3 className="text-[32px] text-paragraph font-medium">Sfeerfoto&apos;s</h3>
      <div className="flex  flex-col lg:flex-row  gap-3">
        {photos.map((photo) => (
          <img key={photo.src} className="w-[288px] h-[300px]" src={photo.src} alt={photo.alt} />
        ))}
      </div>
    </div>
  );
};
