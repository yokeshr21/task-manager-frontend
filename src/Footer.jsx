function Footer() {
    return (
        <footer style={{ textAlign: "center", marginTop: "20px", fontSize: "14px", color: "#555"}}>
            Ⓒ {new Date().getFullYear()}Task Manager. All rights reserved.
        </footer>
    );
}

export default Footer;