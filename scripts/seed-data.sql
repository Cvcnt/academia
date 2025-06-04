-- Inserção de dados de exemplo

-- Inserir academia exemplo
INSERT INTO gyms (id, name, logo_url, primary_color, secondary_color) VALUES 
('550e8400-e29b-41d4-a716-446655440000', 'PowerFit Academia', '/placeholder.svg?height=100&width=100', '#3B82F6', '#8B5CF6');

-- Inserir exercícios básicos
INSERT INTO exercises (name, category, muscle_group, instructions) VALUES 
('Supino Reto', 'Peito', 'Peitoral', 'Deite no banco, mantenha os pés firmes no chão e controle a descida da barra'),
('Supino Inclinado', 'Peito', 'Peitoral Superior', 'Inclinação de 30-45 graus, foque na contração do peitoral superior'),
('Crucifixo', 'Peito', 'Peitoral', 'Movimento amplo, sinta o alongamento do peitoral'),
('Tríceps Testa', 'Braços', 'Tríceps', 'Mantenha os cotovelos fixos, movimento apenas do antebraço'),
('Agachamento Livre', 'Pernas', 'Quadríceps/Glúteos', 'Desça até 90 graus, mantenha o core contraído'),
('Leg Press', 'Pernas', 'Quadríceps', 'Controle a descida, não trave os joelhos na subida'),
('Rosca Direta', 'Braços', 'Bíceps', 'Movimento controlado, contraia o bíceps no topo'),
('Puxada Frontal', 'Costas', 'Latíssimo', 'Puxe até o peito, contraia as escápulas');

-- Inserir usuários exemplo
INSERT INTO users (id, gym_id, email, name, phone, birth_date, level, points, current_streak, best_streak) VALUES 
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'joao.silva@email.com', 'João Silva', '(11) 99999-9999', '1990-05-15', 15, 2450, 7, 12),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'maria.santos@email.com', 'Maria Santos', '(11) 88888-8888', '1985-08-22', 18, 2890, 12, 15),
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440000', 'carlos.lima@email.com', 'Carlos Lima', '(11) 77777-7777', '1992-03-10', 12, 2650, 30, 30),
('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440000', 'ana.costa@email.com', 'Ana Costa', '(11) 66666-6666', '1988-11-05', 15, 2200, 5, 8);

-- Inserir dados de saúde exemplo
INSERT INTO user_health_data (user_id, height, weight, body_fat_percentage, muscle_mass, goals, emergency_contact) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 175, 80.5, 15.0, 68.0, 'Ganhar massa muscular e definição', 'Maria Silva - (11) 88888-8888');

-- Inserir desafios
INSERT INTO challenges (gym_id, title, description, type, target_value, reward_points, start_date, end_date) VALUES 
('550e8400-e29b-41d4-a716-446655440000', '30 Dias Consecutivos', 'Treine por 30 dias seguidos', 'streak', 30, 500, CURRENT_DATE, CURRENT_DATE + INTERVAL '30 days'),
('550e8400-e29b-41d4-a716-446655440000', '10.000 Passos Diários', 'Caminhe 10k passos por 7 dias', 'steps', 70000, 200, CURRENT_DATE, CURRENT_DATE + INTERVAL '7 days'),
('550e8400-e29b-41d4-a716-446655440000', 'Supino 100kg', 'Alcance 100kg no supino reto', 'weight', 100, 300, CURRENT_DATE, CURRENT_DATE + INTERVAL '90 days');

-- Inserir posts da comunidade
INSERT INTO community_posts (user_id, content, points_earned, likes_count, comments_count) VALUES 
('550e8400-e29b-41d4-a716-446655440002', 'Acabei de bater meu recorde pessoal no supino! 💪 85kg x 8 reps', 50, 24, 8),
('550e8400-e29b-41d4-a716-446655440003', '30 dias de treino consecutivos! Quem mais está no desafio? 🔥', 100, 18, 12),
('550e8400-e29b-41d4-a716-446655440004', 'Treino de pernas hoje foi intenso! Agachamento livre 70kg 💥', 75, 31, 6);

-- Inserir ficha de treino exemplo
INSERT INTO workout_plans (id, user_id, name, description, created_by) VALUES 
('550e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440001', 'Treino A - Peito e Tríceps', 'Treino focado em peitoral e tríceps', '550e8400-e29b-41d4-a716-446655440001');

-- Inserir exercícios da ficha
INSERT INTO workout_plan_exercises (workout_plan_id, exercise_id, sets, reps, weight, rest_seconds, order_index) 
SELECT 
    '550e8400-e29b-41d4-a716-446655440010',
    e.id,
    CASE 
        WHEN e.name = 'Supino Reto' THEN 4
        WHEN e.name = 'Supino Inclinado' THEN 3
        WHEN e.name = 'Crucifixo' THEN 3
        WHEN e.name = 'Tríceps Testa' THEN 3
    END,
    CASE 
        WHEN e.name = 'Supino Reto' THEN '8-12'
        WHEN e.name = 'Supino Inclinado' THEN '10-12'
        WHEN e.name = 'Crucifixo' THEN '12-15'
        WHEN e.name = 'Tríceps Testa' THEN '10-12'
    END,
    CASE 
        WHEN e.name = 'Supino Reto' THEN '80kg'
        WHEN e.name = 'Supino Inclinado' THEN '70kg'
        WHEN e.name = 'Crucifixo' THEN '25kg'
        WHEN e.name = 'Tríceps Testa' THEN '30kg'
    END,
    CASE 
        WHEN e.name IN ('Supino Reto', 'Supino Inclinado') THEN 90
        ELSE 60
    END,
    CASE 
        WHEN e.name = 'Supino Reto' THEN 1
        WHEN e.name = 'Supino Inclinado' THEN 2
        WHEN e.name = 'Crucifixo' THEN 3
        WHEN e.name = 'Tríceps Testa' THEN 4
    END
FROM exercises e 
WHERE e.name IN ('Supino Reto', 'Supino Inclinado', 'Crucifixo', 'Tríceps Testa');
