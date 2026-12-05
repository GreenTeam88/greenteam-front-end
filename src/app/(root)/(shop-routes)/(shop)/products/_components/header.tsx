export const AllCarpetsHeader = () => {
  return (
    <div className="flex gap-2  flex-col lg:px-6  ">
      <h2 className="text-[#464646] font-semibold text-2xl lg:text-[36px]">Alle tapijten</h2>
      <div className="flex laptop:items-center flex-col lg:flex-row gap-4">
        <img alt="Woonkamer met grijze bank en tapijt" src="/shop/products/page-header.png" className="w-[266px] h-[114px]" />
        <p>
          Alle tapijten zijn sfeervol, comfortabel en van hoge kwaliteit. Ze passen perfect in elke ruimte – van
          gezellige woonkamers tot stijlvolle kantoren. Dankzij hun zachte textuur, geluiddempende werking en
          onderhoudsgemak zijn ze een ideale keuze voor elk interieur.
        </p>
      </div>
    </div>
  );
};
