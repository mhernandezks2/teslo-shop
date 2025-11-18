interface Props {
    title: string;
    subTitle?: string;
}

export const CustomJumbotron = ({ title, subTitle }: Props) => {

    const defaultSubTitle = "Descubre nuestra colección exclusiva de ropa inspirada en el diseño innovador de Tesla. Estilo minimalista y elegante para los amantes de la tecnología y la moda.";

    return (
        <section className="py-10 px-4 lg:px-8 bg-muted/30">
            <div className="container mx-auto text-center">
            <h1 className="font-montserrat text-2xl lg:text-5xl font-light tracking-tight mb-6">
                {title}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                {subTitle || defaultSubTitle}
            </p>
            </div>
        </section>
    );
};
