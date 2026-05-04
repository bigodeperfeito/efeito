import { Text, View } from 'react-native';
import { useEffect, useState } from 'react';

export default function App() {
  const [mensagem, setMensagem] = useState("Carregando mensagem...");
  useEffect(() => {
    setTimeout(()=>{setMensagem("Confia no processo");
    },2000);

  },[]);

  
  return (
    <View style={{marginTop:50, fontSize:80}}>
      <Text> {mensagem} </Text>
    </View>
  );
}


