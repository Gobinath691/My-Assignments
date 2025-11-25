// function getbrowser(browsername) {
//     if (browsername=== "chrome") {
//         console.log("supported browser is chrome");}
//         else if (browsername==="edge") {
//             console.log("supported browser is edge");
            
//         } else {
//             console.log("unsupprted browser");
            
//         }
        
// }
// getbrowser("firefox")

//Function 1: Launch browser by using if else
    function launchbrowser(browsername) {
        if (browsername==="chrome") {
            console.log("Launching chrome browser");
            
        }else{
            console.log("Launching other browser");
            
        }
    }
launchbrowser("Firefox")

//Function 2: RunTests using(switch-case)
function runtests(testtype) {
    switch (testtype) {
        case "somke":
            console.log("Running somke test..");
            
            break;
        case "sanity":
            console.log("Running sanity test...");

            break;
        case "Regression":
            console.log("Running Regression test..");

            break;
    
        default:
            console.log("Invalid test type running smoke test by default..");
            
            break;
    }
}
runtests("Regression")