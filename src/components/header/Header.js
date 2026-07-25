import './Header.css';

function Header() {
    return (
        <div>
            <div className="flex">
                <div>Name</div>
                <div className="disp-flex">
                    <div>Home</div>
                    <div>Products</div>
                    <div>About</div>
                    <div>Contact</div>
                </div>
                <div>Linkedin</div>
            </div>

        </div>
    );

}

export default Header;