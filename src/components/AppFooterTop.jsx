export default function AppFooterTop({merchandise}) {
    return (
        
            <section className="footer-top">
                <div className="container">

                    {/*iterazione JSX merchandise */}
                    {merchandise.map(merch => (
                        <div className="merchandise" key={merch.icon}>

                            <img className="mobile" src={merch.icon} alt="" title={merch.title} />
                            <span>{merch.caption.toUpperCase()}</span>

                        </div>
                    ))}

                </div>
            </section>
        
    )
}

