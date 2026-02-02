import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
} from 'react-native';

export default function HomeScreen() {
  const [workMinutes, setWorkMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);

  const [seconds, setSeconds] = useState(workMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isWork, setIsWork] = useState(true);

  useEffect(() => {
    setSeconds(workMinutes * 60);
  }, [workMinutes]);

  useEffect(() => {
    let timer: number | undefined;

    if (isRunning && seconds > 0) {
      timer = setInterval(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
    }

    if (seconds === 0) {
      const nextIsWork = !isWork;
      setIsWork(nextIsWork);
      setSeconds((nextIsWork ? workMinutes : breakMinutes) * 60);
      setIsRunning(false);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRunning, seconds]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const applyPreset = (work: number, rest: number) => {
    setIsRunning(false);
    setIsWork(true);
    setWorkMinutes(work);
    setBreakMinutes(rest);
    setSeconds(work * 60);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pomodoro Timer</Text>

      <Text style={styles.mode}>
        {isWork ? 'Работа' : 'Перерыв'}
      </Text>

      <Text style={styles.timer}>
        {formatTime(seconds)}
      </Text>

      {/* Кнопки управления */}
      <View style={styles.row}>
        <Button
          title={isRunning ? 'Пауза' : 'Старт'}
          onPress={() => setIsRunning(!isRunning)}
        />
        <Button
          title="Сброс"
          onPress={() => applyPreset(workMinutes, breakMinutes)}
        />
      </View>

      {/* Пресеты */}
      <Text style={styles.subtitle}>Готовые варианты</Text>
      <View style={styles.row}>
        <Button title="25 / 5" onPress={() => applyPreset(25, 5)} />
        <Button title="50 / 10" onPress={() => applyPreset(50, 10)} />
      </View>

      {/* Ручной ввод */}
      <Text style={styles.subtitle}>Свои значения (мин)</Text>
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Работа"
          keyboardType="numeric"
          value={workMinutes.toString()}
          onChangeText={text => setWorkMinutes(Number(text) || 0)}
        />
        <TextInput
          style={styles.input}
          placeholder="Перерыв"
          keyboardType="numeric"
          value={breakMinutes.toString()}
          onChangeText={text => setBreakMinutes(Number(text) || 0)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    textAlign: 'center',
    color: 'blue',
    marginBottom: 10,
  },
  mode: {
    textAlign: 'center',
    fontSize: 18,
    color: 'blue',
  },
  timer: {
    fontSize: 48,
    textAlign: 'center',
    color: 'blue',
    marginVertical: 20,
  },
  subtitle: {
    marginTop: 20,
    marginBottom: 5,
    textAlign: 'center',
    color: 'blue',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 5,
  },
  input: {
    borderWidth: 1,
    width: 80,
    padding: 5,
    textAlign: 'center',
  },
});