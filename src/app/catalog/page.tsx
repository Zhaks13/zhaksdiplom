import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductsSection from "@/components/ProductsSection";

export default function CatalogPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            {/* Основной контент / Main Content */}
            <main className="flex-1 flex flex-col w-full bg-background transition-colors duration-500 pt-20">
                <ProductsSection />
            </main>

            <Footer />
        </div>
    );
}
