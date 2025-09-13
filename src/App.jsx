import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
<h1>
      CICD JENKINS DEMO
</h1>
<p>
  jenkins source code uses git repo and set brach / main poll scm triggers option * * * * *  bulidstep add bulid step select window
  batch command in that <b> <u> npm install</u></b> <u> call npm run dev</u>  rmdir "c:\.............tomcat9\webapps\forntend demo" new folder called ecommerce
  mkdir "c:\......tomcat9\webapp\jenkinsfrontdemo"
</p>
   <div>
 <p> bulid step add bulid step <b> WINDOWNS BATCH command</b></p>
 stop tomcat 9
 start tomcat9
   </div>
   </div>
  )
}

export default App