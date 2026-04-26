package com.foodorder;

import com.foodorder.entity.*;
import com.foodorder.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.util.Collections;

/**
 * DataSeeder
 * Pre-populates the database with default Administrative and User accounts, Restaurants,
 * Menus, and a default Address to ensure all frontend interactions map perfectly
 * without generating HTTP 500 NoSuchElement Exceptions due to an empty database.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired private UserRepository userRepository;
    @Autowired private AddressRepository addressRepository;
    @Autowired private RestaurantRepository restaurantRepository;
    @Autowired private MenuRepository menuRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            System.out.println("No data found... Seeding Database...");

            // Create Admin
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@food.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(UserRole.ROLE_ADMIN);
            userRepository.save(admin);

            // Create User
            User user = new User();
            user.setUsername("user");
            user.setEmail("user@food.com");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRole(UserRole.ROLE_USER);
            user = userRepository.save(user);

            // Create Default Address (ID 1 for Frontend Hardcoded Demo)
            Address address = new Address();
            address.setUser(user);
            address.setStreet("123 Food Street");
            address.setCity("Mumbai");
            address.setState("MH");
            address.setZipCode("400001");
            address.setCountry("India");
            addressRepository.save(address);

            // Create Restaurant 1
            Restaurant r1 = new Restaurant();
            r1.setName("Spicy Symphony");
            r1.setDescription("Authentic Indian Curries & Warm Naan.");
            r1.setRating(4.8);
            r1.setImageUrl("/images/curry.png");
            r1 = restaurantRepository.save(r1);

            // Menus for R1
            Menu m1 = new Menu();
            m1.setName("Butter Chicken Meal");
            m1.setDescription("Creamy tomato gravy with tender chicken.");
            m1.setPrice(350.0);
            m1.setImageUrl("/images/curry.png");
            m1.setRestaurant(r1);
            menuRepository.save(m1);

            Menu m1b = new Menu();
            m1b.setName("Garlic Naan");
            m1b.setDescription("Soft and buttery flatbread infused with garlic.");
            m1b.setPrice(60.0);
            m1b.setImageUrl("/images/curry.png");
            m1b.setRestaurant(r1);
            menuRepository.save(m1b);

            // Create Restaurant 2
            Restaurant r2 = new Restaurant();
            r2.setName("The Burger Joint");
            r2.setDescription("Gourmet burgers with crispy bacon.");
            r2.setRating(4.5);
            r2.setImageUrl("/images/burger.png");
            r2 = restaurantRepository.save(r2);

            // Menus for R2
            Menu m2 = new Menu();
            m2.setName("Double Cheese Smash Burger");
            m2.setDescription("Two smashed patties, gooey cheese, brioche bun.");
            m2.setPrice(280.0);
            m2.setImageUrl("/images/burger.png");
            m2.setRestaurant(r2);
            menuRepository.save(m2);

            Menu m2b = new Menu();
            m2b.setName("Onion Rings");
            m2b.setDescription("Crispy golden battered onion rings.");
            m2b.setPrice(120.0);
            m2b.setImageUrl("/images/burger.png");
            m2b.setRestaurant(r2);
            menuRepository.save(m2b);

            // Create Restaurant 3
            Restaurant r3 = new Restaurant();
            r3.setName("Fries & Co.");
            r3.setDescription("Stunning truffle fries with parmesan.");
            r3.setRating(4.9);
            r3.setImageUrl("/images/fries.png");
            r3 = restaurantRepository.save(r3);

            // Menus for R3
            Menu m3 = new Menu();
            m3.setName("Truffle Parmesan Fries");
            m3.setDescription("Crispy shoestring fries tossed in truffle oil and imported cheese.");
            m3.setPrice(180.0);
            m3.setImageUrl("/images/fries.png");
            m3.setRestaurant(r3);
            menuRepository.save(m3);

            System.out.println("Data Seeding Complete!");
        }
    }
}
