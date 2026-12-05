import { notFound } from 'next/navigation';

import { pageMetadata } from '@/lib/seo';
import { getProductById } from '@/utils/shop/query-tools';
import { CategorySection } from '../../_components/category';
import { AddToCartBtn } from './_components/add-to-cart-btn';
import { ProductBasicInfo } from './_components/basic-info';
import { ColorsVariants } from './_components/colors-variants';
import { FloorInstalation } from './_components/foor-instalation';
import { ImagesSection } from './_components/images-section';
import { NeedHelp } from './_components/need-help';
import { ProductTabs } from './_components/product-details/tabs';
import { SizeCalculation } from './_components/size-calculation';
import { SizeVariants } from './_components/size-variants';

export async function generateMetadata({ params: { id } }: { params: { id: string } }) {
  const product = await getProductById({ productId: decodeURIComponent(id) });
  if (!product) return {};
  const text = (product.description || '').replace(/\s+/g, ' ').trim();
  const description = text
    ? text.length > 155
      ? `${text.slice(0, 152)}...`
      : text
    : `${product.title} in de webshop van GreenTeam.`;
  return pageMetadata(product.title, description, `/product/${id}`);
}

export default async function ProductPage({ params: { id } }: { params: { id: string } }) {
  const product = await getProductById({ productId: decodeURIComponent(id) });
  if (!product) return notFound();
  const productImages = product?.images.edges.map((edge) => edge.node.url);
  return (
    <div className="flex pt-5 px-2 lg:px-0 max-w-[1440px] flex-col">
      <CategorySection />
      <div className="flex flex-col  lg:flex-row gap-3">
        <ImagesSection images={productImages || []} title={product.title} />
        <div className="flex flex-col gap-3">
          <ProductBasicInfo product={product} />
          <ColorsVariants product={product} />
          <SizeVariants product={product} />
          <SizeCalculation product={product} />
          <AddToCartBtn />
          <NeedHelp />
          <FloorInstalation />
        </div>
      </div>
      <ProductTabs product={product} />

      {/*      <ProductContactInfo /> */}
    </div>
  );
}
