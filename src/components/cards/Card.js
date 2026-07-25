import "./Card.css"

function Card() {
    return (
        <div className="card-parent">
            <div className="head-icons">
                <div className="head-svg">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="2"><path d="M8 6h8"></path><path d="M6 10h12"></path><path d="M12 2v20"></path></svg>
                </div>
                <div className="head-header">
                    Buy Now
                </div>
            </div>
            <div className="image-section">
                <div className="image">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="2"><path d="M8 6h8"></path><path d="M6 10h12"></path><path d="M12 2v20"></path></svg>

                </div>
                <div className="description-image">
                    <h5>etc</h5>
                </div>
            </div>
            <div className="des-flex">

                <div className="description">

                    ksdnvcsjdkfvnsdjkvvfdsnfvksdnvfkjfnvdkkvndjsknfwajfndnvksdnfiovmslkmd

                </div>
            </div>
        </div>
    )
}

export default Card;