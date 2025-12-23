import  Container  from '@mui/material/Container'
import AppBar from '../../components/AppBar'
import BoardBar from './BoarBar'
import BoardContent from './BoardContent'

function Board() {
  return (
    <Container disableGutters maxWidth ={false} sx={{height: '100vh', backgroundColor: '#4db6ac'}}>
      <AppBar />
      <BoardBar />
      <BoardContent />
    </Container>
  )
}

export default Board