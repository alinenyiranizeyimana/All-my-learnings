import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.junit.jupiter.params.provider.CsvSource;
import java.util.stream.Stream;
import static org.junit.jupiter.api.Assertions.*;

public class MathOperationsTest {
    // Method to be tested
    public int square(int number) {
        return number * number;
    }

    // Method to check if number is even
    public boolean isEven(int number) {
        return number % 2 == 0;
    }
    @ParameterizedTest
    @ValueSource(ints = {0, 1, 2, 3, 4, 5})
    void testSquareWithValueSource(int input) {
        int expected = input * input;
        int actual = square(input);
        assertEquals(expected, actual, 
            "Square of " + input + " should be " + expected);
    }
    @ParameterizedTest
    @CsvSource({
        "0, 0",
        "1, 1",
        "2, 4",
        "3, 9",
        "4, 16",
        "5, 25"
    })
    void testSquareWithCsvSource(int input, int expected) {
        int actual = square(input);
        assertEquals(expected, actual, 
            "Square of " + input + " should be " + expected);
    }


    @ParameterizedTest
    @MethodSource("provideTestCasesForSquare")
    void testSquareWithMethodSource(int input, int expected) {
        int actual = square(input);
        assertEquals(expected, actual);
    }
    private static Stream<Arguments> provideTestCasesForSquare() {
        return Stream.of(
            Arguments.of(0, 0),
            Arguments.of(1, 1),
            Arguments.of(2, 4),
            Arguments.of(-2, 4),
            Arguments.of(5, 25),
            Arguments.of(10, 100)
        );
    }
    // Test for even number check
    @ParameterizedTest
    @MethodSource("provideTestCasesForEvenCheck")
    void testIsEven(int input, boolean expected) {
        boolean actual = isEven(input);
        assertEquals(expected, actual, 
            input + (expected ? " should be" : " should not be") + " even");
    }

    private static Stream<Arguments> provideTestCasesForEvenCheck() {
        return Stream.of(
            Arguments.of(0, true),
            Arguments.of(1, false),
            Arguments.of(2, true),
            Arguments.of(-1, false),
            Arguments.of(-2, true),
            Arguments.of(999, false),
            Arguments.of(1000, true)
        );
    }
}
