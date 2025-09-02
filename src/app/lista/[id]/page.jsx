"use client";

import { useEffect, useState } from "react";

export default function Detalhes({ params }) {
    const [id, setId] = useState(null);
    const [collection, setCollection] = useState(null);

    useEffect(() => {
        const getParams = async () => {
            const resolvedParams = await params;
            setId(resolvedParams.id);
        };

        getParams();
    }, [params]);

    useEffect(() => {
        if (!id) return;
        
        const fetchData = async () => {
            const response = await fetch(
                `http://localhost:4000/collections/${id}`
            );
            const data = await response.json();
            setCollection(data);
        };
        fetchData();
    }, [id]);

    return (
        <div>
            <h1>Página de Detalhes {id}</h1>
            <p>ID da coleção: {id}</p>
            {collection && (
                <div>
                    <h2>{collection.name}</h2>
                    <p>{collection.description}</p>
                </div>
            )}
        </div>
    );
}
