import { Outlet, NavLink } from 'react-router-dom'

function StudentLayout(){
    return (
        <div className = "student-layout">
            <aside className = "sidebar">
                <h2> JAMBS</h2>
                <nav>
                    <NavLink 
                    to="/student/dashboard"
                    end
                     className={({ isActive }) =>
                    isActive ? 'active' : ''
                     }>
                    Dashboard
                    </NavLink>

                    <NavLink 
                    to="/student/syllabus"
                    end
                     className={({ isActive }) =>
                    isActive ? 'active' : ''
                     }>
                    Syllabus
                    </NavLink>

                     <NavLink 
                    to="/student/practice"
                    end
                     className={({ isActive }) =>
                    isActive ? 'active' : ''
                     }>
                    Practice
                    </NavLink>

                     <NavLink 
                    to="/student/progress"
                    end
                     className={({ isActive }) =>
                    isActive ? 'active' : ''
                     }>
                    Progress
                    </NavLink>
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