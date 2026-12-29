import React from 'react';
import { Text } from 'react-native';
import { useSettings } from '../context/SettingsContext';
import { buildHighlightSegments } from '../utils/textHighlight';

export default function HighlightedText({ text, matches = [] }) {
  const { theme, type } = useSettings();
  const segments = buildHighlightSegments(text, matches);

  return (
    <Text style={[type.body, { color: theme.text }]} selectable>
      {segments.map((seg, idx) =>
        seg.highlighted ? (
          <Text
            key={`${idx}-${seg.text.length}`}
            style={{
              backgroundColor: theme.highlightBg,
              color: theme.highlightText,
              fontWeight: '700',
            }}
          >
            {seg.text}
          </Text>
        ) : (
          <Text key={`${idx}-${seg.text.length}`}>{seg.text}</Text>
        )
      )}
    </Text>
  );
}
