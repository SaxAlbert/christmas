const div=document.createElement('div')
const table=document.createElement('table')

//div.classList.add('hide')
div.id='jssection'
document.body.appendChild(div)
div.appendChild(table)



const thead=document.createElement('thead')
const tr_zero=document.createElement('tr')
table.appendChild(thead)
thead.appendChild(tr_zero)
/**
 * @type {{title:string}[]}
 */
const head_arr=[
    {
        title: 'Osztály'
    },
    {
        title: 'Manó'
    },
    {
        title: 'Műszak'
    },
]
for(key in head_arr){
    const th=document.createElement('th')
    th.innerText=head_arr[key].title
    thead.appendChild(th)
}

const tbody=document.createElement('tbody')
table.appendChild(tbody)
const arr=[
    {
        osztaly:'Logisztika',
        mano:'Kovács Máté',
        mano2:'Kovács József',
        muszak:'Délelöttös',
        muszak2:'Délutános'
    },
    {
        osztaly:'Könyvelés',
        mano:'Szabó Anna',
        muszak:'Éjszakai'
    },
    {
        osztaly:'Játékfejlesztés',
        mano:'Varga Péter',
        mano2:'Nagy Eszter',
        muszak:'Délutános',
        muszak2:'Éjszakai'
    }
]
for(key of arr){
    const tr=document.createElement('tr')
    tbody.appendChild(tr)
    const td1=document.createElement('td')
    const td2=document.createElement('td')
    const td3=document.createElement('td')

    td1.innerText=key.osztaly
    td2.innerText=key.mano

    td3.innerText=key.muszak

    if(key.muszak2 && key.mano2){
        td1.rowSpan="2"
        const tr2=document.createElement('tr')
        const td4=document.createElement('td')
        const td5=document.createElement('td')

        td4.innerText=key.mano2
        td5.innerText=key.muszak2

        tbody.appendChild(tr2)
        tr2.appendChild(td4)
        tr2.appendChild(td5)
    }

    tr.appendChild(td1)
    tr.appendChild(td2)
    tr.appendChild(td3)
}

const form=document.createElement('form')
form.id='jsform'
div.appendChild(form)

//
const form_arr1=[
    {
        content:'Osztály',
        id:'osztaly',
        name:'osztaly',
    },
    {
        content:'Manó 1',
        id:'mano1',
    },
]


//mano1
for(key of form_arr1){
    Mano(key.id,key.content,key.label_id,key.name)
}
//mano 1 muszak
ManoSelect('muszak1','Manó 1 műszak','muszak1','Válassz műszakot!','Délelöttös','Délutános','Éjszakás')

//mano2 checkbox
const div3=document.createElement('div')
form.appendChild(div3)

const input2=document.createElement('input')
input2.type="checkbox"
input2.id="masodikmano"
input2.name="masodikmano"
const label3=document.createElement('label')
label3.htmlFor='masodikmano'
label3.innerText='Két manót veszek fel'

div3.appendChild(input2)
div3.appendChild(label3)


const man2=Mano('mano2','Manó 2','mano2','mano2',)
ManoSelect('muszak2','Manó 2 műszak','muszak2','Válassz műszakot!','Délelöttös','Délutános','Éjszakás')


const button=document.createElement('button')
button.innerText='Hozzáadás'
form.appendChild(button)

//--------------function----------------
function Mano(id,content,label_id,name){
    const div=document.createElement('div')
    const label=document.createElement('label')
    label.htmlFor=id
    label.innerText=content

    const br=document.createElement('br')

    const input=document.createElement('input')
    input.id=label_id
    input.name=name

    const span=document.createElement('span')
    span.classList.add('error')

    form.appendChild(div)
    div.appendChild(label)
    div.appendChild(br)
    div.appendChild(input)
    div.appendChild(br)
    div.appendChild(span)
}
function ManoSelect(htmlfor,content,id,cont1,cont2,cont3,cont4){
    div.appendChild(form)
const div2=document.createElement('div')
form.appendChild(div2)
const label2=document.createElement('label')
label2.htmlFor=htmlfor
label2.innerText=content
const br=document.createElement('br')
div2.appendChild(label2)

div2.appendChild(br)
const select=document.createElement('select')
select.id=id
div2.appendChild(select)

const opt1=document.createElement('option')
const opt2=document.createElement('option')
const opt3=document.createElement('option')
const opt4=document.createElement('option')

opt2.value=1
opt3.value=2
opt4.value=3

opt1.innerText=cont1
opt2.innerText=cont2
opt3.innerText=cont3
opt4.innerText=cont4

select.appendChild(opt1)
select.appendChild(opt2)
select.appendChild(opt3)
select.appendChild(opt4)

}