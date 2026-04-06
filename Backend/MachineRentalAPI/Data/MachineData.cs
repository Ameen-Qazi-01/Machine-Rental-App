using MachineRentalAPI.Models;

namespace MachineRentalAPI.Data
{
    public static class MachineData
    {
        public static List<Machine> Machines = new List<Machine>()
        {
            new Machine { Id = 1, Name = "Tractor", RentPerDay = 500, IsAvailable = true },
            new Machine { Id = 2, Name = "JCB", RentPerDay = 1500, IsAvailable = true }
        };
    }
}