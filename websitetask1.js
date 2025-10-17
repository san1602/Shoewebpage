// imgcard1
// sliptanimation sliptanimationactive
// slipt sliptactive 
// total




let total= document.getElementsByClassName('total')[0]
// console.log(total,'total')
let imgcard= document.getElementsByClassName('imgcard1')[0]
// console.log(imgcard,'imgcard')
let sliptanimation= document.getElementsByClassName('sliptanimation')
// console.log(sliptanimation,'sliptanimationactive')
let slipt= document.getElementsByClassName('slipt')
// console.log(slipt,'slipt')
let imgcard2= document.getElementsByClassName('imgcard2')[0]
//  console.log(imgcard2,'imgcard2')



total.addEventListener("scroll", (event) => { 
    const imgcardtop =imgcard.getBoundingClientRect().top
    const imgcard2top =imgcard2.getBoundingClientRect().top
    const sectionheight = imgcard.offsetHeight;
    const viewportheight = window.innerHeight;
    // console.log(imgcardtop,'imgcardtop')
    // console.log(imgcard2top,'imgcard2top')
    // console.log(sectionheight,'sectionheight')
    // console.log(viewportheight,'viewportheight')

    if (imgcardtop < viewportheight && imgcardtop + sectionheight > 0) {
        sliptanimation[0].classList.add('sliptanimationactive')
        Array.from(slipt).forEach((Element) => {
            Element.classList.add('sliptactive');
        });
    } 
    if (imgcard2top < viewportheight && imgcard2top+ + sectionheight > 0) {
        sliptanimation[1].classList.remove('sliptanimationactive')
        Array.from(slipt).forEach((Element) => {
            Element.classList.remove('sliptactive');
        });
        setTimeout(addsecoundanimation,500)
           function addsecoundanimation(){
                sliptanimation[1].classList.add('sliptanimationactive')
                Array.from(slipt).forEach((Element) => {
                    Element.classList.add('sliptactive');
                });
            }
    } 
    
})

 
 
 
//  let slipt1= document.getElementsByClassName('slipt')
//  console.log(slipt1, 'slipt1')

//  total.addEventListener("scroll", (event) => {
//     const imgcard2tpop =imgcard2.getBoundingClientRect().top
//     const sectionheight = imgcard2.offsetHeight;
//     const viewportheight = window. innerHeight;
//     console.log(sectionheight , 'sectionheight')
//     console.log(sectionheight , 'sectionheight')
//     console.log(viewportheight , 'viewportheight')

//     if (imgcard2tpop < viewportheight && imgcard2tpop + sectionheight > 0) {
//         sliptanimation.classList.add('sliptanimationactive')
//         Array.from(slipt).forEach((Element) => {
//             Element.classList.add('sliptactive')
//         })
//     }
//  })
 