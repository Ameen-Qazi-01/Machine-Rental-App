namespace MachineRentalAPI.Models
{
        public class Machine
        {
            public int Id { get; set; }
            public string Name { get; set; }
            public double RentPerDay { get; set; }
            public bool IsAvailable { get; set; }
        }
    
}
