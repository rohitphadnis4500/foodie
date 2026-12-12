
USE foodie_db;

-- Insert Categories

INSERT IGNORE INTO categories (name, description)
VALUES
('Pizza', 'Delicious freshly baked pizzas'),
('Burgers', 'Fresh and tasty burgers'),
('Biryani', 'Authentic Indian biryani'),
('Beverages', 'Refreshing drinks'),
('Desserts', 'Delicious sweet treats');


-- Insert Food Items

INSERT INTO food_items
(category_id, name, description, price, is_available)

SELECT c.id, f.name, f.description, f.price, TRUE
FROM (
    SELECT 'Pizza' AS category,
           'Margherita Pizza' AS name,
           'Classic cheese pizza' AS description,
           199.00 AS price

    UNION ALL

    SELECT 'Pizza', 'Farmhouse Pizza',
           'Pizza with fresh vegetables', 299.00

    UNION ALL

    SELECT 'Burgers', 'Veg Burger',
           'Crispy vegetable patty burger', 99.00

    UNION ALL

    SELECT 'Burgers', 'Chicken Burger',
           'Juicy chicken burger', 149.00

    UNION ALL

    SELECT 'Biryani', 'Chicken Biryani',
           'Authentic chicken dum biryani', 249.00

    UNION ALL

    SELECT 'Biryani', 'Veg Biryani',
           'Biryani with fresh vegetables', 179.00

    UNION ALL

    SELECT 'Beverages', 'Cold Coffee',
           'Chilled creamy coffee', 99.00

    UNION ALL

    SELECT 'Beverages', 'Fresh Lime Soda',
           'Refreshing lime drink', 69.00

    UNION ALL

    SELECT 'Desserts', 'Chocolate Brownie',
           'Rich chocolate brownie', 129.00

    UNION ALL

    SELECT 'Desserts', 'Vanilla Ice Cream',
           'Classic vanilla ice cream', 79.00
) AS f

JOIN categories c ON c.name = f.category

WHERE NOT EXISTS (
    SELECT 1
    FROM food_items fi
    WHERE fi.category_id = c.id
    AND fi.name = f.name
);
