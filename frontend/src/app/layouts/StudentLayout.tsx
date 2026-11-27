import { Outlet } from 'react-router-dom'

function StudentLayout(){
    return (
        <div className = "student-layout">
            <aside className = "sidebar">
                <h2> JAMBS</h2>
                <nav>

                </nav>
            </aside>

            <div className = "student-content">
                <header className = "student-header">
                    <p>Student Dashboard</p>
                </header>

                <main>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default StudentLayout