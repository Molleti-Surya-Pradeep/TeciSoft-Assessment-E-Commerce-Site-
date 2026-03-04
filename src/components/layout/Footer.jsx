import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>© 2026 MyStore. All rights reserved.</p>
    </footer>
  );
};

const styles = {
  footer: {
    background: "#f1f1f1",
    padding: "1rem",
    textAlign: "center",
    marginTop: "2rem",
  },
};

export default Footer;
