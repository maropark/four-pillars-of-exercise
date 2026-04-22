import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const dbSchema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'pillars',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'description', type: 'string' },
        { name: 'weekly_target_sessions', type: 'number' },
        { name: 'is_active', type: 'boolean' },
      ],
    }),
    tableSchema({
      name: 'body_parts',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'pillar_id', type: 'string', isIndexed: true },
        { name: 'muscle_group', type: 'string' },
        { name: 'antagonist_ids', type: 'string' }, // JSON array as string
      ],
    }),
    tableSchema({
      name: 'movements',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'body_part_ids', type: 'string' }, // JSON array as string
        { name: 'pillar_id', type: 'string', isIndexed: true },
        { name: 'movement_pattern', type: 'string' },
        { name: 'equipment', type: 'string' }, // JSON array as string
        { name: 'difficulty', type: 'number' },
        { name: 'default_sets', type: 'number' },
        { name: 'default_reps', type: 'number' },
        { name: 'default_duration_seconds', type: 'number' },
        { name: 'instructions', type: 'string' },
        { name: 'tags', type: 'string' }, // JSON array as string
        { name: 'video_url', type: 'string' },
      ],
    }),
    tableSchema({
      name: 'routines',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'pillar_ids', type: 'string' }, // JSON array as string
        { name: 'movements_json', type: 'string' }, // serialized RoutineMovement[]
        { name: 'coverage_score_json', type: 'string' }, // serialized CoverageScore
        { name: 'estimated_minutes', type: 'number' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'workout_sessions',
      columns: [
        { name: 'routine_id', type: 'string' },
        { name: 'date', type: 'number' }, // timestamp
        { name: 'pillar_ids', type: 'string' }, // JSON array as string
        { name: 'movements_json', type: 'string' }, // serialized CompletedMovement[]
        { name: 'coverage_score_json', type: 'string' },
        { name: 'duration_minutes', type: 'number' },
        { name: 'notes', type: 'string' },
        { name: 'mood', type: 'number' }, // 1-5 rating
        { name: 'created_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'user_profiles',
      columns: [
        { name: 'fitness_level', type: 'string' }, // 'beginner' | 'intermediate' | 'advanced'
        { name: 'goals', type: 'string' }, // JSON array as string
        { name: 'available_equipment', type: 'string' }, // JSON array as string
        { name: 'weekly_session_target', type: 'number' },
        { name: 'active_pillar_ids', type: 'string' }, // JSON array as string
        { name: 'body_weight_kg', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
  ],
});
