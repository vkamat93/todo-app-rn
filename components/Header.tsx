import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { createHomeStyles } from '@/assets/styles/home.styles'
import useTheme from '@/hooks/useTheme';
import { getTodos } from '@/utils/todos';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

interface HeaderProps {
  todos: any[];
}

const Header = ({ todos }: HeaderProps) => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors)

  const completedCount = todos ? todos.filter(todo => todo.isCompleted).length : 0;
  const totalCount = todos ? todos.length : 0;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <View style={homeStyles.header}>
      <View style={homeStyles.titleContainer}>
        <LinearGradient colors={colors.gradients.primary} style={homeStyles.iconContainer}>
          <Ionicons name='flash-outline' size={29} color="#ffffff"/>
        </LinearGradient>

        <View style={homeStyles.titleTextContainer}>
          <Text style={homeStyles.title}>Today&apos;s tasks</Text>
          <Text style={homeStyles.subtitle}>{completedCount} of {totalCount} finished</Text>
        </View>
      </View>

      <View style={homeStyles.progressContainer}>
        <View style={homeStyles.progressBarContainer}>
          <View style={homeStyles.progressBar}>
            <LinearGradient
              colors={colors.gradients.success}
              style={[homeStyles.progressFill, { width: `${progressPercent}%` }]}
            />
          </View>
          <Text style={homeStyles.progressText}>{Math.round(progressPercent)}%</Text>
        </View>
      </View>
    </View>
  )
}

export default Header