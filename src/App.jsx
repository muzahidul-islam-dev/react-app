import './App.css'
import Student from './components/Student'

function App() {

  const students = [
    { name: 'Elon Musk', email: 'elonmusk@gmail.com' },
    { name: 'Bill Gates', email: 'billgates@gmail.com' },
    { name: 'Mark Zuckerberg', email: 'markzuckerberg@gmail.com' },
    { name: 'Sundar Pichai', email: 'sundarpichai@gmail.com' },
    { name: 'Tim Cook', email: 'timcook@gmail.com' },
    { name: 'Larry Page', email: 'larrypage@gmail.com' },
    { name: 'Sergey Brin', email: 'sergeybrin@gmail.com' },
    { name: 'Warren Buffett', email: 'warrenbuffett@gmail.com' },
    { name: 'Steve Jobs', email: 'stevejobs@gmail.com' },
    { name: 'Jeff Bezos', email: 'jeffbezos@gmail.com' }
  ]

  return (
    <div className='max-w-7xl px-10 mx-auto'>
      {students.map((item, index) => <Student key={index} student={item} />)}

    </div>
  )
}

export default App
