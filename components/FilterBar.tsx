import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { TodoFilter } from '@/types/todo';

interface FilterBarProps {
  activeFilter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  allCount: number;
  activeCount: number;
  completedCount: number;
}

export function FilterBar({ 
  activeFilter, 
  onFilterChange, 
  allCount, 
  activeCount, 
  completedCount 
}: FilterBarProps) {
  const tintColor = useThemeColor({}, 'tint');
  const textColor = useThemeColor({}, 'text');
  const backgroundColor = useThemeColor({ light: '#f0f0f0', dark: '#333' }, 'background');

  const filters: { key: TodoFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: allCount },
    { key: 'active', label: 'Active', count: activeCount },
    { key: 'completed', label: 'Completed', count: completedCount },
  ];

  return (
    <ThemedView style={styles.container}>
      {filters.map((filter) => (
        <TouchableOpacity
          key={filter.key}
          style={[
            styles.filterButton,
            { backgroundColor: backgroundColor },
            activeFilter === filter.key && { backgroundColor: tintColor }
          ]}
          onPress={() => onFilterChange(filter.key)}
        >
          <ThemedText
            style={[
              styles.filterText,
              { color: textColor },
              activeFilter === filter.key && { color: '#fff' }
            ]}
          >
            {filter.label}
          </ThemedText>
          <ThemedText
            style={[
              styles.countText,
              { color: textColor },
              activeFilter === filter.key && { color: '#fff' }
            ]}
          >
            {filter.count}
          </ThemedText>
        </TouchableOpacity>
      ))}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },
  filterButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  countText: {
    fontSize: 12,
    opacity: 0.8,
  },
});