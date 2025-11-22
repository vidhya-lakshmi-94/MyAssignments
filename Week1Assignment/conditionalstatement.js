function launchBrowser(browserName) {

    
    if (browserName==="chrome") 
        {
        console.log(`launch ${browserName} browser`);
    }
  else if(browserName==="edge") 
        {
        console.log(`launch ${browserName} browser`);
        }
else  {
    console.log("do not launch any browser")
      }
    }


function runTests() {

    switch (testType) {
        case "smoke":

            console.log("smoke testing");
            
            break;

    case "sanity":

            console.log("sanity testing");
            
            break;
case "regression":

            console.log("regression testing");
            
            break;
 
        default:
            console.log("system testing");
            
            break;
    }
    
}
launchBrowser("firefox")
runTests(testType="sanity")