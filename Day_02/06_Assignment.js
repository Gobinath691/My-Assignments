                    //var,let,const
//Gobal veriable
const browserVersion = "chrome";
function getbrowserVersion() {
    if (browserVersion === "chrome") {
        var localbrowserVersion= "chrome123";//var is function scoped
        }
    console.log(localbrowserVersion);
    
}
getbrowserVersion()

//convert var to let
function getbrowserVersionwithlet() {
    if (browserVersion=== "chrome") {
        let localbrowserVersion="chrome123" //using let (block scoped)
        console.log(localbrowserVersion); //print inside the block
        }
        console.log(localbrowserVersion);//not find 
        
}
getbrowserVersion()