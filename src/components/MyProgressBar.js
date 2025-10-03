import { useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

var percent = 5;
function Progess(props) {
  const { style, animColor } = props;
  const [, setPercent] = useState(5);
  setTimeout(()=>{
    if (percent> 98) {
      percent = 5;
    } else {
      percent += 1;
    }
    setPercent(percent + 1);
  }, 100);
  var color = animColor? animColor:'#46FF33';
  const _style = {
    height: '100%',
    backgroundColor: color, 
    borderBottomLeftRadius: style.borderRadius,
    borderTopLeftRadius: style.borderRadius,
  };
  return <View style={[_style, {width: percent+'%'}]}></View>;
}
export default function MyProgress(props) {
  const { style, animColor } = props;

  return (
      <View style={[style, styles.progressBar]}>
        {/* <Animated.View style={{ ...StyleSheet.absoluteFill, borderRadius: 18, backgroundColor: "#46FF33", width: percent+'%' }}/> */}
        <Progess animColor={animColor} style={style}/>
      </View>
  );
}

const styles = StyleSheet.create({
  progressBar: {
  },
});