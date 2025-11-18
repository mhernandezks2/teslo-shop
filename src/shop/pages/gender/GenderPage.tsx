import { CustomPagination } from "@/components/custom/CustomPagination";
import { CustomJumbotron } from "@/shop/components/CustomJumbotron";
import { ProductsGrid } from "@/shop/components/ProductsGrid";
import { useProducts } from "@/shop/hooks/useProducts";
import { useParams } from "react-router";

export const GenderPage = () => {

    const { gender } = useParams();
    const { data } = useProducts();

    const genderLabel = gender === "men" ? "Men´s"
        : gender === "women" ? "Women´s"
        : gender === "kids" ? "Young & Wild"
        : "Todos";

    return (
        <>
            <CustomJumbotron title={`${genderLabel} Collection`} subTitle="Ropa minimalista y elegante inspirada en el diseño futurista de Tesla." />
            <ProductsGrid products={data?.products || []} />
            <CustomPagination totalPages={data?.pages || 1} />
        </>
    );
};
