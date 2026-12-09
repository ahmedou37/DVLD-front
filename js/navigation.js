function toMain() {

    const currentPage = window.location.pathname;

    if (!currentPage.endsWith("/main.html")) {
        window.location.href = "../../../main.html";
    }
}
toMain()