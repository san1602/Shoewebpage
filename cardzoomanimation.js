// let total=document.getElementsByClassName('total')[0]
console.log(total,'total')
let cardsection=document.getElementsByClassName('totalcoverimages')[0]
// console.log(cardsection,('totalcoverimages'))
let cardimage=document.getElementsByClassName('coverimages2')
// console.log(cardimage,'coverimages2')
let scale=1.5
 total.addEventListener("scroll", (event) => {
    const cardsectiontop =cardsection.getBoundingClientRect().top
    const sectionheight = cardsection.offsetHeight;
    const viewportheight = window. innerHeight;
    // console.log(cardsectiontop , 'cardsectiontop')
    // console.log(sectionheight , 'sectionheight')
    // console.log(viewportheight , 'viewportheight')

    if (cardsectiontop < viewportheight && cardsectiontop + sectionheight > 0) {
        console.log("welocme")
        if(scale>1 && cardsectiontop%40==0){
            scale-=0.1
             Array.from(cardimage).forEach((Element) => {
                console.log(scale,'scale')
                Element.style.transform=`scale(${scale})`;
            });
        }
    }
    else{
        if(scale<1.5 && cardsectiontop%40==0){
            scale+=0.1
        }
    }
 })
 