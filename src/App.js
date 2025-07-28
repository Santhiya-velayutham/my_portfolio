import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Navbar from "./Components/Navbar";
import { AuthProvider } from "./Components/Authcontext";
import Projects from "./Pages/Projects";
import SkillsSection from "./Components/SkillsSection";
import EducationSection from "./Components/EducationSection";
import WorkExperience from "./Components/WorkExperience";
import ManagementData from "./Components/ManagementData";
import LoginFile from "./Components/LoginFile";
import BorrowedBooks from "./Components/BorrowedBooks";
import Boxpacker from "./Components/Boxpacker";
import LoginCostFile from "./Components/LoginCostFile";
import EmployeeMaster from "./Components/EmployeeMaster";
import EmployeeDisplay from "./Components/EmployeeDisplay";
import Typewriter from "./Components/Typewriter";
import EmployeeList from "./Components/EmployeeList";
import SelectedEmployee from "./Components/SelectedEmployee";
import Footer from "./Components/Footer";


function App() {

  return (
      <AuthProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<><Home/></>} /> 
            <Route path="/home" element={<><Home/></>} />
            <Route path="emplist" element={<><EmployeeList/></>} />
            <Route path="/experience" element={<WorkExperience />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<SkillsSection />} />
            <Route path="/qualification" element={<EducationSection />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/manage" element={<ManagementData />} />
            <Route path='/login' element={<LoginFile />} />
            <Route path="/costlogin" element={<LoginCostFile />} />
            <Route path='/books' element={<BorrowedBooks />} />
            <Route path='/empmaster' element={<EmployeeMaster />} />
            <Route path="/employee-display" element={<EmployeeDisplay />} />
            <Route path="/boxpacker" element={<Boxpacker />} />
            <Route path='Typewriter' element ={<Typewriter/>}/>
            <Route path='footer' element ={<Footer/>}/>
            <Route path='select' element ={<SelectedEmployee/>}/>
          </Routes>
        </Router>
      </AuthProvider>
  
  );
}

export default App;