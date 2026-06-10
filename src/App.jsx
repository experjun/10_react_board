import { useState } from "react";

function App() {
    // TODO 1. 게시글 데이터를 저장할 state를 선언하시오.

    // TODO 2. 검색어를 저장할 state를 선언하시오.

    // TODO 3. 검색어를 기준으로 게시글 목록을 필터링하시오.

    return (
        <div style={styles.page}>
            <div style={styles.container}>
                <header style={styles.header}>
                    <h1 style={styles.logo}>React Board</h1>
                    <p style={styles.subText}>React 게시판 기본 홈페이지</p>
                </header>

                <nav style={styles.nav}>
                    <button style={styles.activeMenu}>게시판</button>
                    <button style={styles.menuButton}>공지사항</button>
                    <button style={styles.menuButton}>자료실</button>
                    <button style={styles.menuButton}>문의사항</button>
                    <button style={styles.menuButton}>로그인</button>
                </nav>

                <main style={styles.main}>
                    <section style={styles.summary}>
                        <div style={styles.summaryCard}>
                            <span style={styles.summaryLabel}>전체 게시글</span>
                            {/* TODO 4. 전체 게시글 개수를 출력하시오. */}
                        </div>

                        <div style={styles.summaryCard}>
                            <span style={styles.summaryLabel}>검색 결과</span>
                            {/* TODO 5. 검색 결과 개수를 출력하시오. */}
                        </div>

                        <div style={styles.summaryCard}>
                            <span style={styles.summaryLabel}>최근 작성일</span>
                            <strong style={styles.summaryDate}>2026-06-10</strong>
                        </div>
                    </section>

                    <section style={styles.boardTop}>
                        <h2 style={styles.boardTitle}>게시글 목록</h2>
                        <p style={styles.boardDescription}>
                            수업 공지와 학습 자료를 확인할 수 있습니다.
                        </p>
                    </section>

                    <section style={styles.searchBox}>
                        <input
                            type="text"
                            placeholder="제목 또는 작성자 검색"
                            style={styles.searchInput}
                            // TODO 6. value와 onChange 이벤트를 작성하시오.
                        />
                    </section>

                    <section style={styles.tableBox}>
                        <table style={styles.table}>
                            <thead>
                                <tr>
                                    <th style={styles.th}>번호</th>
                                    <th style={styles.th}>분류</th>
                                    <th style={styles.th}>제목</th>
                                    <th style={styles.th}>작성자</th>
                                    <th style={styles.th}>작성일</th>
                                    <th style={styles.th}>조회수</th>
                                </tr>
                            </thead>

                            <tbody>
                                {
                                    // TODO 7. map 함수를 사용하여 게시글 목록을 출력하시오.
                                }
                            </tbody>
                        </table>
                    </section>
                </main>

                <footer style={styles.footer}>
                    © 2026 React Board. All rights reserved.
                </footer>
            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        backgroundColor: "#eef2ff",
        padding: "20px 0",
        fontFamily: "Arial, sans-serif"
    },
    container: {
        width: "900px",
        margin: "0 auto",
        backgroundColor: "#ffffff",
        borderRadius: "14px",
        overflow: "hidden",
        boxShadow: "0 6px 20px rgba(0,0,0,0.1)"
    },
    header: {
        padding: "20px",
        backgroundColor: "#2563eb",
        textAlign: "center"
    },
    logo: {
        margin: 0,
        color: "#ffffff",
        fontSize: "26px"
    },
    subText: {
        margin: "6px 0 0",
        color: "#dbeafe",
        fontSize: "14px"
    },
    nav: {
        display: "flex",
        justifyContent: "center",
        gap: "8px",
        padding: "12px",
        backgroundColor: "#eff6ff"
    },
    activeMenu: {
        padding: "8px 16px",
        border: "none",
        backgroundColor: "#2563eb",
        color: "#ffffff",
        borderRadius: "18px",
        cursor: "pointer",
        fontSize: "14px"
    },
    menuButton: {
        padding: "8px 16px",
        border: "1px solid #bfdbfe",
        backgroundColor: "#ffffff",
        color: "#1e40af",
        borderRadius: "18px",
        cursor: "pointer",
        fontSize: "14px"
    },
    main: {
        padding: "20px 24px"
    },
    summary: {
        display: "flex",
        gap: "12px",
        marginBottom: "20px"
    },
    summaryCard: {
        flex: 1,
        padding: "14px",
        backgroundColor: "#f8fafc",
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        textAlign: "center"
    },
    summaryLabel: {
        display: "block",
        color: "#6b7280",
        marginBottom: "6px",
        fontSize: "13px"
    },
    summaryValue: {
        fontSize: "22px",
        color: "#2563eb"
    },
    summaryDate: {
        fontSize: "18px",
        color: "#2563eb"
    },
    boardTop: {
        textAlign: "center",
        marginBottom: "16px"
    },
    boardTitle: {
        margin: 0,
        color: "#111827",
        fontSize: "22px"
    },
    boardDescription: {
        margin: "6px 0 0",
        color: "#6b7280",
        fontSize: "14px"
    },
    searchBox: {
        marginBottom: "16px"
    },
    searchInput: {
        width: "100%",
        padding: "12px",
        border: "1px solid #d1d5db",
        borderRadius: "10px",
        boxSizing: "border-box",
        fontSize: "14px",
        outline: "none"
    },
    tableBox: {
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        overflow: "hidden"
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "center"
    },
    th: {
        padding: "12px",
        backgroundColor: "#f1f5f9",
        color: "#374151",
        borderBottom: "1px solid #e5e7eb",
        fontSize: "14px"
    },
    td: {
        padding: "12px",
        borderBottom: "1px solid #e5e7eb",
        color: "#374151",
        fontSize: "14px"
    },
    titleTd: {
        padding: "12px",
        borderBottom: "1px solid #e5e7eb",
        color: "#111827",
        textAlign: "left",
        fontWeight: "bold",
        fontSize: "14px"
    },
    badge: {
        padding: "4px 10px",
        backgroundColor: "#dbeafe",
        color: "#1d4ed8",
        borderRadius: "16px",
        fontSize: "12px",
        fontWeight: "bold"
    },
    footer: {
        padding: "18px",
        backgroundColor: "#f9fafb",
        color: "#6b7280",
        textAlign: "center",
        borderTop: "1px solid #e5e7eb",
        fontSize: "13px"
    }
};

export default App;