
import { useEffect, useState } from "react";
import "./CarParts.css"
const CarParts = () => {
    const [repuestos, setRepuestos] = useState([]);
    const [visibleItems, setVisibleItems] = useState(10);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchRepuestos = async () => {
            try {
                const apiUrl = "https://api.jsonbin.io/v3/b/69e535e236566621a8ce210a";
                const apiKey = "$2a$10$7L0fDBh3v77EF1usWl4EfOwXzcST0EFg9vISOOTUPBq7xcutgDBU2";
                const response = await fetch(apiUrl, {
                    headers: { "X-Access-Key": apiKey }
                });
                const data = await response.json();
                const articles = data.record?.articles;
                setRepuestos(Array.isArray(articles) ? articles : []);
            } catch (err) {
                console.error("Error al obtener los repuestos:", err);
            }
        };
        fetchRepuestos();
    }, []);

    const handleVerMas = () => {
        setVisibleItems(prev => prev + 10);
    };

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
        setVisibleItems(10);
    };

    const repuestosFiltrados = repuestos.filter((repuesto) => {
        const nombre = repuesto.articleProductName || "";
        return nombre.toLowerCase().includes(searchTerm.toLowerCase());
    });

    const repuestosVisibles = repuestosFiltrados.slice(0, visibleItems);
    const hayMasItems = repuestosFiltrados.length > visibleItems;

    return (
        <div className="car-parts-inicio" >
            <h1>Repuestos de Carro</h1>
            <div className="busqueda-container" style={{ marginBottom: '1.5rem' }}>
                <input
                    type="text"
                    placeholder="Buscar por nombre del repuesto"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="busqueda-input"
                />
            </div>
            <div className="repuestos-grid" >
                {repuestosVisibles.map((repuesto, index) => (
                    <div key={index} className="repuesto-card">
                        <h3>{repuesto.articleProductName || `Repuesto ${index + 1}`}</h3>
                        <p><strong>Código:</strong> {repuesto.articleNo || 'N/A'}</p>
                        <p><strong>Proveedor:</strong> {repuesto.supplierName || 'N/A'}</p>
                        <p><strong>ID Artículo:</strong> {repuesto.articleId || 'N/A'}</p>
                        {repuesto.s3image && (
                            <img src={repuesto.s3image} alt={repuesto.articleProductName} className="repuesto-image" />
                        )}
                    </div>
                ))}
            </div>
            {hayMasItems && (
                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <button
                        onClick={handleVerMas}
                        className="ver-mas-button"
                    >
                        Ver más
                    </button>
                </div>
            )}
        </div>
    );
};

export default CarParts;