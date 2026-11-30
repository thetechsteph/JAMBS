import Button from "../../../components/ui/Button"
import Input from "../../../components/ui/Input"
import Label from "../../../components/ui/Label"

function DashboardPage() {
    return ( 
        <main className ="min-h-screen bg-grey-100 p-8">
            
            <h1 className="text-2xl font-bold">Welcome to JAMBS</h1>
            <p className="mt-2 text-gray-600">Your preparation starts here.</p>

          <Label htmlFor="student-name">Search for a student</Label>

             <Input
             type = "text"
             id = "student-name"
                placeholder = "Search..."
                className = "max-w-md"
             />
            
            <div className = "flex gap-4">
                <Button variant="primary">Start Learning</Button>
                <Button variant="secondary">View Syllabus</Button>
                <Button variant="danger" size ='sm' >Delete</Button>

               
            </div>
        </main>
    )
}

export default DashboardPage 