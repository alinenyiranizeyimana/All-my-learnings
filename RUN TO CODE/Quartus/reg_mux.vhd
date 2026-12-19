module mux_4to1_32bit (
    input [31:0] data_in_0,
    input [31:0] data_in_1,
    input [31:0] data_in_2,
    input [31:0] data_in_3,
    input [1:0] select,
    output reg [31:0] data_out
);


begin
    case (select)
        2'b00: data_out = data_in_0;
        2'b01: data_out = data_in_1;
        2'b10: data_out = data_in_2;
        2'b11: data_out = data_in_3;
        default: data_out = 32'b0; // default behavior
    endcase
end

endmodule
