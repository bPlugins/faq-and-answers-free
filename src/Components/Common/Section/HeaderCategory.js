export const HeaderCategory = ({
    attributes,
    activeCategory,
    setActiveCategory,

}) => {

    const { faqData } = attributes;
    const unique = [...new Set(faqData.map(f => f.categories))];
    const categories = ["all", ...unique]

    return (
        <>
            {
                <div className='categories-Container'>

                    <div className="category-filter">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`category-btn ${activeCategory === cat ? "active" : ""}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </button>
                        ))}
                    </div>

                </div>
            }
        </>
    )
}
